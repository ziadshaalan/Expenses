using Expenses.API.Dtos;
using Expenses.API.Model;

namespace Expenses.API.Data.Services
{
    public interface ITransactionsService
    {
        Task<Transaction> Add(PostTransactionDto transactionDto, int userId);
        Task<Transaction?> Update(int id, PutTransactionDto transactionDto);
        Task<List<Transaction>> GetAll(int userId);
        Task<Transaction?> GetById(int id);
        Task Delete(int id);
    }
}
