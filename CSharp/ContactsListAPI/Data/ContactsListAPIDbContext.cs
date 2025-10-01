using ContactsListAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace ContactsListAPI.Data
{
    public class ContactsListAPIDbContext : DbContext
    {
        public ContactsListAPIDbContext(DbContextOptions options) : base(options)
        {
        }

        public DbSet<Contact> Contacts { get; set; }
    }
}
