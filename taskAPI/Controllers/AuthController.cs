using AutoMapper;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
using taskAPI.Model;
using taskAPI.Model.DTOs;
using taskAPI.Repository.IRepository;

namespace taskAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthRepository _authRepository;
        private readonly IUserRepository _userRepository;
        private readonly PasswordHasher<User> _passwordHasher;
        private readonly IMapper _mapper;
        public AuthController(IAuthRepository authRepository, IUserRepository userRepository, IMapper mapper)
        {
            _authRepository = authRepository;
            _userRepository = userRepository;
            _passwordHasher = new PasswordHasher<User>();
            _mapper = mapper;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginDto loginDto)
        {
            var user = _userRepository.GetUserByemail(loginDto.Email);

            if (user == null)
            {
                return Unauthorized("Invalid email or password");

            }

            var result = _passwordHasher.VerifyHashedPassword(
                user,
                user.Password,
                loginDto.Password);

            if (result == PasswordVerificationResult.Failed)
                return Unauthorized("Invalid email or password");

            var token = _authRepository.GenerateJwtToken(user);
            var refreshToken = GenerateRefreshToken();

            user.RefreshToken = refreshToken;
            user.RefreshTokenExpiryTime = DateTime.UtcNow.AddDays(7);
            _userRepository.SaveChanges();

            return Ok(new AuthResponseDto
            {
                UserId = user.Id,
                Email = user.Email,
                Token = token,
                RefreshToken = refreshToken
            });
        }

        [HttpPost("register")]
        public IActionResult Register([FromBody] UserDto userDto)
        {
            if (userDto == null)
            {
                return BadRequest(ModelState);
            }
            if (_userRepository.GetUserByEmail(userDto.Email))
            {
                // ModelState.AddModelError("", "User already exists!");
                // return StatusCode(404, ModelState);
                return BadRequest(new { message = "User already exists!" });
            }

            var user = _mapper.Map<taskAPI.Model.User>(userDto);

            user.Password = _passwordHasher.HashPassword(user, userDto.Password);

            if (!_userRepository.RegisterUser(user))
            {
                ModelState.AddModelError("", "Something went wrong while saving the user!");
                return StatusCode(500, ModelState);
            }

            var token = _authRepository.GenerateJwtToken(user);

            return Ok(new AuthResponseDto
            {
                UserId = user.Id,
                Email = user.Email,
                Token = token
            });

        }
        //
        [HttpPost("refresh")]
        public IActionResult RefreshToken([FromBody] TokenRequestDto tockenReustDto)
        {
            // Validate the refresh token
            var user = _userRepository.RefreshUserTocken(tockenReustDto.RefreshToken);

            // If the refresh token is invalid or expired, return an error response
            if (user == null || user.RefreshTokenExpiryTime <= DateTime.UtcNow)
            {
                return Unauthorized("Invalid refresh token");
            }
            // Generate a new JWT token and refresh token
            var newJwtToken = _authRepository.GenerateJwtToken(user);
            // Generate a new refresh token and update the user's refresh token and expiry time
            var newRefreshToken = GenerateRefreshToken();

            // Update the user's refresh token and expiry time in the database
            user.RefreshToken = newRefreshToken;
            user.RefreshTokenExpiryTime = DateTime.UtcNow.AddDays(7);

            _userRepository.SaveChanges();

            return Ok(new AuthResponseDto
            {
                UserId = user.Id,
                Email = user.Email,
                Token = newJwtToken,
                RefreshToken = newRefreshToken
            });
        }

        // Refresh token endpoint
        private string GenerateRefreshToken()
        {
            // Generate a secure random refresh token
            var randomBytes = new byte[64];
            // Use a secure random number generator to fill the byte array
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomBytes);
            return Convert.ToBase64String(randomBytes);
        }
    }
}
