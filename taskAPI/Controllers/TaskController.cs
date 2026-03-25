using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using taskAPI.Model.DTOs;
using taskAPI.Repository.IRepository;

namespace taskAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class TaskController : ControllerBase
    {
        
      private readonly ITaskRepository _taskRepository;
      private readonly IMapper _mapper;

        public TaskController(ITaskRepository taskRepository, IMapper mapper)
        {
            _taskRepository = taskRepository;
            _mapper = mapper;
        }

        // GET: api/Task
        [HttpGet]
        public IActionResult GetTasks()
        {
            int userId = GetUserIdFromToken();
            var tasks = _taskRepository.GetAllTasksByUser(userId);

            var todoTaskDtos = _mapper.Map<IEnumerable<Model.DTOs.TodoTaskDto>>(tasks);

            return Ok(todoTaskDtos);
        }

        //get task by id
        [HttpGet("{id}", Name = "GetTaskById")]
        public IActionResult GetTaskById(int id)
        {
            int userId = GetUserIdFromToken();

            var task = _taskRepository.GetTaskById(id, userId);

            if (task == null)
            {
                return NotFound();
            }
            var todoTaskDto = _mapper.Map<Model.DTOs.TodoTaskDto>(task);

            return Ok(todoTaskDto);
        }

        // POST: api/Task
        [HttpPost]
        public IActionResult CreateTask([FromBody] TodoTaskCreateDto todoTaskDto)
        {
            if (todoTaskDto == null)
            {
                return BadRequest(ModelState);
            }

            int userId = GetUserIdFromToken();

            var todoTask = _mapper.Map<Model.TodoTask>(todoTaskDto);

            todoTask.UserId = userId;

           // _taskRepository.CreateTask(task);
           if (!_taskRepository.CreateTask(todoTask))
            {
                return StatusCode(500, new { message = "Something went wrong when saving the task." });
            }

            var createdTaskDto = _mapper.Map<TodoTaskDto>(todoTask);

            return CreatedAtRoute("GetTaskById", new { id = todoTask.Id }, createdTaskDto);
        }

        // PUT: api/Task/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateTask(int id, [FromBody] TodoTaskUpdateDto todoTaskDto)
        {
            if (todoTaskDto == null || id != todoTaskDto.Id)
            {
                return BadRequest(ModelState);
            }

            int userId = GetUserIdFromToken();

            var existingTask = _taskRepository.GetTaskById(id, userId);

            if (existingTask == null)
            {
                return NotFound();
            }
            _mapper.Map(todoTaskDto, existingTask);

            if (!_taskRepository.UpdateTask(existingTask))
            {
                ModelState.AddModelError("", $"Something went wrong when updating the task.");
                return StatusCode(500, ModelState);
            }

            return NoContent();
        }

        // DELETE: api/Task/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteTask(int id)
        {
            int userId = GetUserIdFromToken();

            var existingTask = _taskRepository.GetTaskById(id, userId);

            if (existingTask == null)
            {
                return NotFound();
            }

            _taskRepository.DeleteTask(existingTask);

            //if (!_taskRepository.Save())
            //{
            //    ModelState.AddModelError("", $"Something went wrong when deleting the task.");
            //    return StatusCode(500, ModelState);
            //}
            return NoContent();
        }

        //------Helper------
        // Get UserId from JWT token
        private int GetUserIdFromToken()
        {
            var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == "id");
            return userIdClaim != null ? int.Parse(userIdClaim.Value) : 0;
        }
    }
}
