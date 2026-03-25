using taskAPI.Model;

namespace taskAPI.Repository.IRepository
{
    public interface ITaskRepository
    {
        IEnumerable<TodoTask> GetAllTasksByUser(int userId);
        TodoTask? GetTaskById(int id, int userId);
        bool CreateTask(TodoTask todoTask);
        bool UpdateTask(TodoTask todoTask);
        void DeleteTask(TodoTask todoTask);
         bool Save();
    }
}
