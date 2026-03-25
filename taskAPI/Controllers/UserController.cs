using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using taskAPI.Model;
using taskAPI.Model.DTOs;
using taskAPI.Repository.IRepository;

namespace taskAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    //Added Authorization to the controller
    [Authorize]
    public class UserController : ControllerBase
    {
        private readonly IUserRepository _userRepository;
        private readonly IMapper _mapper;

        public UserController(IUserRepository userRepository, IMapper mapper)
        {
            _userRepository = userRepository;
            _mapper = mapper;
        }

        [HttpGet("me")]
        public IActionResult GetCurrentUser() {           
            
            int userId = GetUserIdFromToken();

            var user = _userRepository.GetUserById(userId);
            if (user == null)
            {
                return NotFound();
            }

            var userDto = _mapper.Map<UserDto>(user);

            userDto.Password = ""; // Hide password in response

            return Ok(userDto);
        }

        [HttpGet("{userId}",Name = "GetUserById")]
        public IActionResult GetUserById(int userId)
        {
            var user = _userRepository.GetUserById(userId);
            if (user == null)
            {
                return NotFound();
            }
            var userDto = _mapper.Map<UserDto>(user);

            return Ok(userDto);
        }

        //[HttpPost]
        //public IActionResult RegisterUser([FromBody] UserDto userDto)
        //{
        //    if (userDto == null)
        //    {
        //        return BadRequest(ModelState);
        //    }
        //    if (_userRepository.GetUserByEmail(userDto.Email))
        //    {
        //        ModelState.AddModelError("", "User already exists!");
        //        return StatusCode(404, ModelState);
        //    }

        //    //if(!ModelState.IsValid)
        //    //{
        //    //    return BadRequest(ModelState);
        //    //}

        //    var user = _mapper.Map<taskAPI.Model.User>(userDto);

        //    if (!_userRepository.RegisterUser(user))
        //    {
        //        ModelState.AddModelError("", "Something went wrong while saving the user!");
        //        return StatusCode(500, ModelState);
        //    }

            
        //    return CreatedAtRoute("GetUserById", new {userId = user.Id},user);

        //}

        [HttpPatch("{userId}")]
        public IActionResult UpdateUser(int userId, [FromBody] UpdateUserDto updateDto)
        {
            if (updateDto == null || userId != updateDto.Id)
            {
                return BadRequest(ModelState);
            }
            var existingUser = _userRepository.GetUserById(userId);
            if (existingUser == null)
            {
                return NotFound();
            }
            //  var user = _mapper.Map<taskAPI.Model.User>(updateDto);
            existingUser.Name = updateDto.Name;
            existingUser.Email = updateDto.Email;
            existingUser.Password = updateDto.Password;

            if (!_userRepository.UpdateUser(existingUser))
            {
                ModelState.AddModelError("", "Something went wrong while updating the user!");
                return StatusCode(500, ModelState);
            }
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
