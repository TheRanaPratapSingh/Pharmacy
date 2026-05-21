using Microsoft.AspNetCore.Mvc;
using PharmacyApi.Models;
using PharmacyApi.Services;

namespace PharmacyApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MedicinesController : ControllerBase
{
    private readonly JsonDataService _dataService;

    public MedicinesController(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [HttpGet]
    public async Task<ActionResult<List<Medicine>>> GetAll()
    {
        var medicines = await _dataService.GetMedicinesAsync();
        return Ok(medicines);
    }

    [HttpGet("search")]
    public async Task<ActionResult<List<Medicine>>> Search([FromQuery] string? name)
    {
        var medicines = await _dataService.SearchMedicinesByNameAsync(name ?? string.Empty);
        return Ok(medicines);
    }

    [HttpPost]
    public async Task<ActionResult<Medicine>> Create([FromBody] Medicine medicine)
    {
        var validationError = ValidateMedicine(medicine);
        if (validationError != null)
        {
            return BadRequest(validationError);
        }

        medicine.Id = 0;
        var created = await _dataService.AddMedicineAsync(medicine);
        return CreatedAtAction(nameof(GetAll), new { id = created.Id }, created);
    }

    private static string? ValidateMedicine(Medicine medicine)
    {
        if (string.IsNullOrWhiteSpace(medicine.FullName))
        {
            return "Full Name is required.";
        }

        if (string.IsNullOrWhiteSpace(medicine.Brand))
        {
            return "Brand is required.";
        }

        if (medicine.Quantity < 0)
        {
            return "Quantity must be a valid number.";
        }

        if (medicine.Price < 0)
        {
            return "Price must be a valid decimal.";
        }

        if (medicine.ExpiryDate == default)
        {
            return "Expiry Date is required.";
        }

        return null;
    }
}
