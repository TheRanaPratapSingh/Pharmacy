using System.Text.Json;
using PharmacyApi.Models;

namespace PharmacyApi.Services;

public class JsonDataService
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    private readonly string _medicinesPath;
    private readonly string _salesPath;
    private readonly object _fileLock = new();

    public JsonDataService(IWebHostEnvironment environment)
    {
        var dataDirectory = Path.Combine(environment.ContentRootPath, "Data");
        Directory.CreateDirectory(dataDirectory);
        _medicinesPath = Path.Combine(dataDirectory, "medicines.json");
        _salesPath = Path.Combine(dataDirectory, "sales.json");
        EnsureDataFilesExist();
    }

    private void EnsureDataFilesExist()
    {
        if (!File.Exists(_medicinesPath))
        {
            File.WriteAllText(_medicinesPath, "[]");
        }

        if (!File.Exists(_salesPath))
        {
            File.WriteAllText(_salesPath, "[]");
        }
    }

    public async Task<List<Medicine>> GetMedicinesAsync()
    {
        return await ReadJsonAsync<List<Medicine>>(_medicinesPath) ?? new List<Medicine>();
    }

    public async Task SaveMedicinesAsync(List<Medicine> medicines)
    {
        await WriteJsonAsync(_medicinesPath, medicines);
    }

    public async Task<List<Sale>> GetSalesAsync()
    {
        return await ReadJsonAsync<List<Sale>>(_salesPath) ?? new List<Sale>();
    }

    public async Task SaveSalesAsync(List<Sale> sales)
    {
        await WriteJsonAsync(_salesPath, sales);
    }

    public async Task<Medicine?> GetMedicineByIdAsync(int id)
    {
        var medicines = await GetMedicinesAsync();
        return medicines.FirstOrDefault(m => m.Id == id);
    }

    public async Task<Medicine> AddMedicineAsync(Medicine medicine)
    {
        var medicines = await GetMedicinesAsync();
        medicine.Id = medicines.Count == 0 ? 1 : medicines.Max(m => m.Id) + 1;
        medicines.Add(medicine);
        await SaveMedicinesAsync(medicines);
        return medicine;
    }

    public async Task UpdateMedicineAsync(Medicine medicine)
    {
        var medicines = await GetMedicinesAsync();
        var index = medicines.FindIndex(m => m.Id == medicine.Id);
        if (index >= 0)
        {
            medicines[index] = medicine;
            await SaveMedicinesAsync(medicines);
        }
    }

    public async Task<List<Medicine>> SearchMedicinesByNameAsync(string name)
    {
        var medicines = await GetMedicinesAsync();
        if (string.IsNullOrWhiteSpace(name))
        {
            return medicines;
        }

        return medicines
            .Where(m => m.FullName.Contains(name, StringComparison.OrdinalIgnoreCase))
            .ToList();
    }

    public async Task<Sale> AddSaleAsync(CreateSaleRequest request)
    {
        var medicines = await GetMedicinesAsync();
        var medicine = medicines.FirstOrDefault(m => m.Id == request.MedicineId);
        if (medicine == null)
        {
            throw new InvalidOperationException("Medicine not found.");
        }

        if (request.QuantitySold <= 0)
        {
            throw new InvalidOperationException("Quantity sold must be greater than zero.");
        }

        if (request.QuantitySold > medicine.Quantity)
        {
            throw new InvalidOperationException("Insufficient stock.");
        }

        medicine.Quantity -= request.QuantitySold;
        await SaveMedicinesAsync(medicines);

        var sales = await GetSalesAsync();
        var sale = new Sale
        {
            Id = sales.Count == 0 ? 1 : sales.Max(s => s.Id) + 1,
            MedicineId = request.MedicineId,
            QuantitySold = request.QuantitySold,
            SaleDate = DateTime.UtcNow
        };

        sales.Add(sale);
        await SaveSalesAsync(sales);
        return sale;
    }

    private async Task<T?> ReadJsonAsync<T>(string filePath)
    {
        lock (_fileLock)
        {
            if (!File.Exists(filePath))
            {
                return default;
            }
        }

        await using var stream = File.OpenRead(filePath);
        return await JsonSerializer.DeserializeAsync<T>(stream, JsonOptions);
    }

    private async Task WriteJsonAsync<T>(string filePath, T data)
    {
        lock (_fileLock)
        {
            // lock held only for path consistency; write is async below
        }

        await using var stream = File.Create(filePath);
        await JsonSerializer.SerializeAsync(stream, data, JsonOptions);
    }
}
