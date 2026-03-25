using taskAPI.Model;

namespace taskAPI.Repository.IRepository
{
    public interface IAuthRepository
    {
        string GenerateJwtToken(User  user);
    }
}
