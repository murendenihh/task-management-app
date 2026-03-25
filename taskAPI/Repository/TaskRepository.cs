using Microsoft.EntityFrameworkCore;
using taskAPI.Data;
using taskAPI.Model;
using taskAPI.Repository.IRepository;

namespace taskAPI.Repository
{
    public class TaskRepository : ITaskRepository
    {
        private readonly TaskDBContext _db;

        public TaskRepository(TaskDBContext db)
        {
            _db = db;
        }
        public bool CreateTask(TodoTask todoTask)
        {
            _db.TodoTasks.Add(todoTask);

            return this.Save();
        }

        public void DeleteTask(TodoTask todoTask)
        {
            _db.TodoTasks.Remove(todoTask);
            _db.SaveChanges();
        }

        public IEnumerable<TodoTask> GetAllTasksByUser(int userId)
        {
           return _db.TodoTasks.Where(t => t.UserId == userId).OrderByDescending(t => t.CreatedAt).ToList();
        }

        public TodoTask? GetTaskById(int id, int userId)
        {
            return _db.TodoTasks.FirstOrDefault(t => t.Id == id && t.UserId == userId);
        }

        public bool UpdateTask(TodoTask todoTask)
        {
            _db.TodoTasks.Update(todoTask);
            return this.Save();
        }

        public bool Save()
        {
            return _db.SaveChanges() >= 0 ? true : false;
        }

    }
}
