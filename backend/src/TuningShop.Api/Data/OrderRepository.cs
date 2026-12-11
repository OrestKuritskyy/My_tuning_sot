using Microsoft.EntityFrameworkCore;
using TuningShop.Api.Domain;

namespace TuningShop.Api.Data;

public sealed class OrderRepository(TuningDbContext db)
{
    public async Task<Order?> GetByIdAsync(int orderId)
    {
        return await db.Orders
            .Include(o => o.WorkItems)
            .Include(o => o.StatusChanges)
            .AsSplitQuery()
            .FirstOrDefaultAsync(o => o.Id == orderId);
    } 
    public async Task<int> SaveChangesAsync()
    {
        return await db.SaveChangesAsync(); 
    }
    public async Task<List<Order>> GetByStatusAsync(OrderStatus status)
    {
        return await db.Orders
            .AsNoTracking()
            .Where(o => o.Status == status)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
    }
}
