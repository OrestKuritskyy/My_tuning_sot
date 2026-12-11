using TuningShop.Api.Contracts;
using TuningShop.Api.Data;
using TuningShop.Api.Domain;

namespace TuningShop.Api.Application;

public sealed class OrderStatusService(
    TuningDbContext db, TimeProvider clock)
{
    private readonly OrderRepository repository = new(db);

    public Task<Result<OrderDetailsDto>> StartWorkAsync(
        int orderId, int employeeId) =>
        ChangeAsync(orderId,
            (order, now) => order.StartWork(employeeId, now));

    public Task<Result<OrderDetailsDto>> MarkReadyAsync(
        int orderId, int employeeId) =>
        ChangeAsync(orderId,
            (order, now) => order.MarkReady(employeeId, now));

    public Task<Result<OrderDetailsDto>> IssueAsync(
        int orderId, int employeeId) =>
        ChangeAsync(orderId,
            (order, now) => order.Issue(employeeId, now));

    public Task<Result<OrderDetailsDto>> CancelAsync(
        int orderId, CancelOrderRequest request, int employeeId) =>
        ChangeAsync(orderId,
            (order, now) => order.Cancel(
                request.Reason, employeeId, now));

    private async Task<Result<OrderDetailsDto>> ChangeAsync(
        int orderId,
        Func<Order, DateTime, DomainError?> transition)
    {
        var order = await repository.GetByIdAsync(orderId);

        if (order is null)
            return DomainError.NotFound(
                "order_not_found",
                "Замовлення не знайдено.");

        if (transition(order, clock.GetUtcNow().UtcDateTime)
            is { } error)
            return error;

        await repository.SaveChangesAsync();

        return await db.LoadOrderDetailsAsync(order.Id);
    }
}