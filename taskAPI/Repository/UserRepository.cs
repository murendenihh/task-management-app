using taskAPI.Data;
using taskAPI.Model;
using taskAPI.Repository.IRepository;

namespace taskAPI.Repository
{
    public class UserRepository : IUserRepository
    {
       private readonly TaskDBContext _dbContext;

        public UserRepository(TaskDBContext dbContext)
        {
            _dbContext = dbContext;
        }
        public bool GetUserByEmail(string email)
        {
            var value = _dbContext.Users.Any(u => u.Email == email);

            return value;
        }
        public User? GetUserByemail(string email)
        {
            var user = _dbContext.Users.FirstOrDefault(u => u.Email == email);
            return user;
        }
        public User? GetUserById(int userId)
        {
            var user = _dbContext.Users.FirstOrDefault(u => u.Id == userId);

            return user;
        }

        public bool RegisterUser(User user)
        {
            _dbContext.Users.Add(user);

            return SaveChanges();
        }

        public bool UpdateUser(User user)
        {
            _dbContext.Users.Update(user);

            return SaveChanges();   
        }

        public User? RefreshUserTocken(string refreshToken)
        {
            var user = _dbContext.Users.FirstOrDefault(u => u.RefreshToken == refreshToken);
            return user;
        }

        public bool SaveChanges()
        {
            return _dbContext.SaveChanges() >= 0 ? true: false;
        }

    }
}
