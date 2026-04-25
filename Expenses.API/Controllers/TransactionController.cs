using Expenses.API.Data.Services;
using Expenses.API.Dtos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding.Binders;
using System.Security.Claims;

namespace Expenses.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors("AllowAll")]
    [Authorize]
    public class TransactionsController(ITransactionsService service) : ControllerBase
    {
        //private readonly AppDbContext _context;
        //public TransactionController(AppDbContext context)
        //{

        //}

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var transactionDb = await service.GetById(id);
            if (transactionDb == null)
                return NotFound();

            return Ok(transactionDb);
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {

            var nameIdentifierClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(nameIdentifierClaim))
            {
                return BadRequest("Could not get the user id");
            }

            if (!int.TryParse(nameIdentifierClaim, out int userId))
            {
                return BadRequest();
            }

            var allTransactions = await service.GetAll(userId);
            return Ok(allTransactions);
        }

        [HttpPost]
        public async Task<IActionResult> CreateTransaction([FromBody]PostTransactionDto payload)                   //Take the JSON body of the HTTP request and convert it to payload
        {

            // JWT token contains claims (user data embedded inside it when token was created)
            // FindFirstValue looks inside the decoded token and extracts the userId claim
            // ClaimTypes.NameIdentifier is the standard claim type that holds the userId

            var nameIdentifierClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(nameIdentifierClaim))
            {
                return BadRequest("Could not get the user id");
            }

            if(!int.TryParse(nameIdentifierClaim, out int parsedUserId))
            {
                return BadRequest("Invalid user id format");

            }

            var newTransaction = await service.Add(payload, parsedUserId);
            return Ok(newTransaction);

            }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTransaction(int id, [FromBody] PutTransactionDto payload)
        {
            var updateTransaction = await service.Update(id, payload);
            if (updateTransaction == null)
                return NotFound();
            return Ok(updateTransaction);
        }

        [HttpDelete("{id}")] 
        public async Task<IActionResult> DeleteTransaction(int id)
        {
            await service.Delete(id);
            return Ok();
        }

    }
}
