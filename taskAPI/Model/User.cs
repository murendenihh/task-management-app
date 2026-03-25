using System.ComponentModel.DataAnnotations;

namespace taskAPI.Model
{
    public class User
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public string Name { get; set; } = string.Empty;
        [Required]
        public string Email { get; set; } = string.Empty ;
        [Required]
        public string Password { get; set; } = string .Empty ;
        public string? RefreshToken { get; set; }
        public DateTime? RefreshTokenExpiryTime { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public ICollection<TodoTask> TodoTasks { get; set; } = new List<TodoTask>();
    }
}
