using Expenses.API.Dtos;
using Expenses.API.Model;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Expenses.API.Data.Services
{
    public class TransactionsService(AppDbContext context) : ITransactionsService
    {

        public async Task<Transaction> Add(PostTransactionDto transaction, int userId)
        {
            var newTransaction = new Transaction() {                                          // DTO is a simplified object that carries only the data needed for this operation
                                                                                // keeps sensitive fields (like UserId, CreatedAt) out of the API input — set server-side instead
                Amount = transaction.Amount,
                Type = transaction.Type,
                Category = transaction.Category,
                CreatedAt = transaction.CreatedAt,
                UpdatedAt = DateTime.UtcNow,
                UserId = userId               // set from token, not from client input — more secure
            };

            context.Transactions.Add(newTransaction);
            await context.SaveChangesAsync();
            return newTransaction;
        }
        public async Task<Transaction> Update(int id, PutTransactionDto transaction)
        {
            var transactionDb = await context.Transactions.FirstOrDefaultAsync(n => n.Id == id);
            if (transactionDb != null)
            {
                transactionDb.Amount = transaction.Amount;
                transactionDb.Type = transaction.Type;
                transactionDb.Category = transaction.Category;
                transactionDb.UpdatedAt = DateTime.UtcNow;

                context.Transactions.Update(transactionDb);
                await context.SaveChangesAsync();
            }
            return transactionDb;

        }

        public async Task<List<Transaction>> GetAll(int userId)
        {
            var allTransaction =await context.Transactions.Where(n => n.UserId == userId).ToListAsync();
            return allTransaction;
        }

        public async Task<Transaction?> GetById(int id)
        {
            var transactionDb = await context.Transactions.FirstOrDefaultAsync(n => n.Id == id);
            return transactionDb;

        }


        public async Task Delete(int id)
        {
            var transactionDb = await context.Transactions.FirstOrDefaultAsync(n => n.Id == id);
            if (transactionDb != null)
            {
                context.Transactions.Remove(transactionDb);
                await context.SaveChangesAsync();
            }

        }

    }
}


   