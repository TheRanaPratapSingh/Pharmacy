using Microsoft.AspNetCore.Mvc;
using PharmacyApi.Models;
using PharmacyApi.Services;

namespace PharmacyApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SalesController : ControllerBase
{
    private readonly JsonDataService _dataService;

    public SalesController(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [HttpGet]
    public async Task<ActionResult<List<Sale>>> GetAll()
    {
        var sales = await _dataService.GetSalesAsync();
        return Ok(sales);
    }

    [HttpPost]
    public async Task<ActionResult<Sale>> Create([FromBody] CreateSaleRequest request)
    {
        if (request.QuantitySold <= 0)
        {
            return BadRequest("Quantity sold must be greater than zero.");
        }

        try
        {
            var sale = await _dataService.AddSaleAsync(request);
            return Ok(sale);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(ex.Message);
        }
    }
}
