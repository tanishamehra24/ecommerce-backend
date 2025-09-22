import {OrderHeader} from "./OrderHeader";
import {OrderDetails} from "./OrderDetails";

export function OrdersGrid({orders,loadCart}) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div className="order-container" key={order.id}>
            <OrderHeader order={order} />

            <OrderDetails order={order} loadCart={loadCart} />
          </div>
        );
      })}
    </div>
  );
}
