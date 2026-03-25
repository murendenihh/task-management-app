using Microsoft.EntityFrameworkCore;
using taskAPI.Model;

namespace taskAPI.Data
{
    public class TaskDBContext: DbContext
    {

        public TaskDBContext(DbContextOptions<TaskDBContext> options): base(options)
        {

        }

        public DbSet<User> Users => Set<User>();
        public DbSet<TodoTask> TodoTasks => Set<TodoTask>();

    }
}
