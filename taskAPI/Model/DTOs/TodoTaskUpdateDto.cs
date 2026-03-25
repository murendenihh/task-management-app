using System.ComponentModel.DataAnnotations;

namespace taskAPI.Model.DTOs
{
    public class TodoTaskUpdateDto
    {
        public int Id { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        [Required]
        public bool IsCompleted { get; set; } = false;
    }
}
