using Expenses.API.Model.Base;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Expenses.API.Model
{
    public class Transaction : BaseEntity
    {
        public string Type { get; set; }
        public string Category { get; set; }
        public double Amount { get; set; }
        public int UserId { get; set; }
        public virtual User? User { get; set; }
        //enables lazy loading — EF Core only fetches the related User data when you actually access it, not every time you load a transaction:
        //eg.(Transaction.User.Name).
    }

}
