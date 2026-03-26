function TopSelling({ orders }) {

  const itemCount = {};

  orders.forEach((order) => {

    order.items.forEach((item) => {

      if (itemCount[item.name]) {
        itemCount[item.name] += item.quantity;
      } else {
        itemCount[item.name] = item.quantity;
      }

    });

  });

  const sortedItems = Object.entries(itemCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (

    <div className="bg-white shadow-lg p-6 rounded-lg mt-10">

      <h2 className="text-xl font-bold mb-4">
        Top Selling Items
      </h2>

      {sortedItems.length === 0 ? (
        <p>No sales yet</p>
      ) : (

        sortedItems.map(([name, count], index) => (

          <div
            key={index}
            className="flex justify-between border-b py-2"
          >

            <span>
              {index + 1}. {name}
            </span>

            <span>
              {count} sold
            </span>

          </div>

        ))

      )}

    </div>

  );
}

export default TopSelling;