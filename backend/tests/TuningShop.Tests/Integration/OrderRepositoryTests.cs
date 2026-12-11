using TuningShop.Api.Data;
using TuningShop.Api.Domain;
using TuningShop.Tests.Support;

namespace TuningShop.Tests.Integration;

public sealed class OrderRepositoryTests : IAsyncLifetime
{
    private TestDatabase _db = null!;

    public async Task InitializeAsync()
    {
        _db = await TestDatabase.CreateAsync();
    }

    public async Task DisposeAsync()
    {
        await _db.DisposeAsync();
    }

    [Fact]
    public async Task GetByIdAsync_ReturnsOrder()
    {
        var order = await _db.InProgressOrderAsync();

        await using var context = _db.NewContext();
        var repository = new OrderRepository(context);

        var result = await repository.GetByIdAsync(order.Id);

        Assert.NotNull(result);
        Assert.Equal(order.Id, result.Id);
    }

    [Fact]
    public async Task GetByIdAsync_OrderNotFound()
    {
        await using var context = _db.NewContext();
        var repository = new OrderRepository(context);

        var result = await repository.GetByIdAsync(-1);

        Assert.Null(result);
    }

    [Fact]
    public async Task GetByStatusAsync_ReturnsOrders()
    {
        var order = await _db.InProgressOrderAsync();

        await using var context = _db.NewContext();
        var repository = new OrderRepository(context);

        var result = await repository.GetByStatusAsync(
            OrderStatus.InProgress);

        Assert.Contains(result, o => o.Id == order.Id);
        Assert.All(result, o =>
            Assert.Equal(OrderStatus.InProgress, o.Status));
    }

    [Fact]
    public async Task GetStatusHistoryAsync_ReturnsHistory()
    {
        var order = await _db.InProgressOrderAsync();

        await using var context = _db.NewContext();
        var repository = new OrderRepository(context);

        var result = await repository.GetStatusHistoryAsync(order.Id);

        Assert.Equal(2, result.Count);
        Assert.Equal(OrderStatus.New, result[0].ToStatus);
        Assert.Equal(OrderStatus.InProgress, result[1].ToStatus);
    }

    [Fact]
    public async Task GetActiveByCarIdAsync_ReturnsActiveOrder()
    {
        var order = await _db.InProgressOrderAsync();

        await using var context = _db.NewContext();
        var repository = new OrderRepository(context);

        var stored = await repository.GetByIdAsync(order.Id);

        Assert.NotNull(stored);

        var result = await repository.GetActiveByCarIdAsync(
            stored.CarId);

        Assert.NotNull(result);
        Assert.Equal(order.Id, result.Id);
    }

    [Fact]
    public async Task SaveChangesAsync_SavesStatus()
    {
        var order = await _db.InProgressOrderAsync();

        await using var context = _db.NewContext();
        var repository = new OrderRepository(context);

        var stored = await repository.GetByIdAsync(order.Id);

        Assert.NotNull(stored);

        var error = stored.Cancel(
            "Test cancellation",
            _db.Manager.Id,
            _db.Clock.GetUtcNow().UtcDateTime);

        Assert.Null(error);

        await repository.SaveChangesAsync();

        var result = await _db.ReloadAsync(order.Id);

        Assert.Equal(OrderStatus.Cancelled, result.Status);
    }
}