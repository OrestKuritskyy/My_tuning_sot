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
}
