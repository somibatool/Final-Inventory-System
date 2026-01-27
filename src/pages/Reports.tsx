import { Package, FolderOpen, AlertTriangle, XCircle, DollarSign, TrendingUp } from 'lucide-react';
import { useInventory } from '@/contexts/InventoryContext';
import { cn } from '@/lib/utils';

export default function Reports() {
  const { getStats, getCategoryName } = useInventory();
  const stats = getStats();

  const statCards = [
    {
      title: 'Total Items',
      value: stats.totalItems,
      icon: Package,
      color: 'from-primary to-accent',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: FolderOpen,
      color: 'from-accent to-primary',
      bgColor: 'bg-accent/10',
    },
    {
      title: 'Low Stock',
      value: stats.lowStockItems.length,
      icon: AlertTriangle,
      color: 'from-warning to-warning',
      bgColor: 'bg-warning/10',
    },
    {
      title: 'Out of Stock',
      value: stats.outOfStockItems.length,
      icon: XCircle,
      color: 'from-destructive to-destructive',
      bgColor: 'bg-destructive/10',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bgColor)}>
                  <Icon className={cn("w-6 h-6", 
                    stat.title === 'Low Stock' ? 'text-warning' :
                    stat.title === 'Out of Stock' ? 'text-destructive' : 'text-primary'
                  )} />
                </div>
                <TrendingUp className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Total Inventory Value */}
      <div className="bg-card rounded-2xl p-6 border border-border shadow-card">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center">
            <DollarSign className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Inventory Value</p>
            <p className="text-4xl font-bold text-foreground">${stats.totalValue.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Alerts */}
        <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
          <div className="p-5 border-b border-border bg-warning/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Low Stock Alerts</h3>
                <p className="text-sm text-muted-foreground">Items with quantity ≤ 10</p>
              </div>
            </div>
          </div>
          <div className="p-4 max-h-[300px] overflow-y-auto">
            {stats.lowStockItems.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <AlertTriangle className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p>No low stock items</p>
              </div>
            ) : (
              <div className="space-y-3">
                {stats.lowStockItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-warning/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
                        <Package className="w-4 h-4 text-warning" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{getCategoryName(item.categoryId)}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-warning/10 text-warning text-xs font-semibold">
                      {item.quantity} left
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Out of Stock Alerts */}
        <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
          <div className="p-5 border-b border-border bg-destructive/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Out of Stock</h3>
                <p className="text-sm text-muted-foreground">Items with zero quantity</p>
              </div>
            </div>
          </div>
          <div className="p-4 max-h-[300px] overflow-y-auto">
            {stats.outOfStockItems.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <XCircle className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p>No out of stock items</p>
              </div>
            ) : (
              <div className="space-y-3">
                {stats.outOfStockItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-destructive/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                        <Package className="w-4 h-4 text-destructive" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{getCategoryName(item.categoryId)}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-semibold">
                      Out of Stock
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
