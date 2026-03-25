using AutoMapper;

namespace taskAPI.Mapper
{
    public class UserTaskMappings: Profile
    {
        
        public UserTaskMappings() {

            // User Mappings
            CreateMap<taskAPI.Model.User, taskAPI.Model.DTOs.UserDto>().ReverseMap();
            CreateMap<taskAPI.Model.User, taskAPI.Model.DTOs.LoginDto>().ReverseMap();
            // Task Mappings
            CreateMap<taskAPI.Model.TodoTask, taskAPI.Model.DTOs.TodoTaskCreateDto>().ReverseMap();
            CreateMap<taskAPI.Model.TodoTask, taskAPI.Model.DTOs.TodoTaskUpdateDto>().ReverseMap();
            CreateMap<taskAPI.Model.TodoTask, taskAPI.Model.DTOs.TodoTaskDto>().ReverseMap();

        }
    }
}
