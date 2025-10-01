using AthenaTestApi.Helpers;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;

namespace AthenaTestApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AthenaController : ControllerBase
    {
        private readonly AthenaHelper _athenaHelper;

        public AthenaController()
        {
            _athenaHelper = new AthenaHelper();
        }

        [HttpGet("validate-file")]
        public async Task<IActionResult> ValidateFile(string year, string month, string day, string hour, string uniqueId)
        {
            try
            {
                // Construct Athena SQL query based on input parameters
                var query = $@"
                    SELECT COUNT(*)
                    FROM your_parquet_table
                    WHERE year = '{year}'
                      AND month = '{month}'
                      AND day = '{day}'
                      AND hour = '{hour}'
                      AND unique_id_column = '{uniqueId}'";

                // Run query and get result
                var rowCount = await _athenaHelper.RunQuery(query);

                // Return validation result
                return Ok(new
                {
                    Message = rowCount > 0 ? "File data found in Athena." : "File data not found in Athena.",
                    RowCount = rowCount
                });
            }
            catch (Exception ex)
            {
                // Handle any errors
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}