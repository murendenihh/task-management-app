using taskAPI.Model;

namespace taskAPI.Repository.IRepository
{
    public interface IUserRepository
    {
        bool RegisterUser(User user);
        bool UpdateUser(User user);
        bool GetUserByEmail(string email);
        User? GetUserById(int userId);
        User? GetUserByemail(string email);
        User? RefreshUserTocken(string refreshToken);
        bool SaveChanges();
    }
}
