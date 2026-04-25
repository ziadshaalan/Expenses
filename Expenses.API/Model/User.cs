using Expenses.API.Model.Base;
using System.Transactions;

namespace Expenses.API.Model
{
    public class User : BaseEntity
    {
        public string Email { get; set; }
        public string Password { get; set; }
        public List<Transaction> Transactions { get; set; }

    }   
}