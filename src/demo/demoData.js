// Static demo dataset used to run the UI without any backend/API calls.

const demoImageBase = 'https://s3.eu-west-2.amazonaws.com/demo/boandlou/'

export const demoProducts = [
  {
    id: 1,
    name: 'Lightweight Denim Jacket',
    brand: 'zara',
    description: '<p>A demo product description for the shipment tracking sample app.</p>',
    images: [
      { image_path: `${demoImageBase}product-1.jpg`, is_main: true },
      { image_path: `${demoImageBase}product-1-alt.jpg`, is_main: false },
    ],
    variants: [
      {
        id: 101,
        name: 'Small',
        product_price: 2500,
        product_cost: 1500,
        price: '2500.00',
        stock: 20,
      },
      {
        id: 102,
        name: 'Medium',
        product_price: 2700,
        product_cost: 1600,
        price: '2700.00',
        stock: 12,
      },
    ],
  },
  {
    id: 2,
    name: 'Rose Print Summer Top',
    brand: 'Shein',
    description: '<p>Static top product used for orders and shipments.</p>',
    images: [{ image_path: `${demoImageBase}product-2.jpg`, is_main: true }],
    variants: [
      {
        id: 201,
        name: 'S',
        product_price: 1200,
        product_cost: 700,
        price: '1200.00',
        stock: 40,
      },
      {
        id: 202,
        name: 'M',
        product_price: 1350,
        product_cost: 760,
        price: '1350.00',
        stock: 25,
      },
    ],
  },
  {
    id: 3,
    name: 'Cotton Chino Pants',
    brand: 'Cider',
    description: '<p>Demo pants product with multiple variants.</p>',
    images: [{ image_path: `${demoImageBase}product-3.jpg`, is_main: true }],
    variants: [
      {
        id: 301,
        name: '32',
        product_price: 2100,
        product_cost: 1250,
        price: '2100.00',
        stock: 18,
      },
      {
        id: 302,
        name: '34',
        product_price: 2250,
        product_cost: 1350,
        price: '2250.00',
        stock: 9,
      },
    ],
  },
  {
    id: 4,
    name: 'Bershka Knit Scarf',
    brand: 'Bershka',
    description: '<p>Demo scarf product for order item selection.</p>',
    images: [{ image_path: `${demoImageBase}product-4.jpg`, is_main: true }],
    variants: [
      {
        id: 401,
        name: 'One Size',
        product_price: 900,
        product_cost: 420,
        price: '900.00',
        stock: 60,
      },
    ],
  },
]

const mkOrderItem = ({
  id,
  orderId,
  product,
  variant,
  productQuantity,
  shipmentId,
  orderForShipmentView = null,
}) => {
  const variantPayload = {
    id: variant.id,
    name: variant.name,
    product_price: variant.product_price,
    product_cost: variant.product_cost,
  }

  const base = {
    id,
    order_id: orderId,
    shipment_id: shipmentId,
    product_quantity: productQuantity,
    product: {
      id: product.id,
      name: product.name,
      brand: product.brand,
      images: product.images,
    },
    variant_id: variantPayload.id,
    selected_variant: variantPayload,
    variant: variantPayload,
    product_price: variantPayload.product_price,
    product_cost: variantPayload.product_cost,
    // Extra fields used by some shipment/order pages
    created_at: new Date().toISOString(),
  }

  if (!orderForShipmentView) return base

  return {
    ...base,
    order: orderForShipmentView,
  }
}

const daysAgoIso = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString()
const daysFromNowIso = (n) => new Date(Date.now() + n * 24 * 60 * 60 * 1000).toISOString()

export const demoOrders = [
  {
    id: 1001,
    brand: 'zara',
    status: 'Pending',
    total_price: 5200,
    delivery_time: daysFromNowIso(3),
    created_at: daysAgoIso(2),
    customer: {
      name: 'Ayesha Khan',
      address: '12 Demo Street',
      city: 'Mumbai',
      phone_number: '9876543210',
      email: 'ayesha@example.com',
      payment_method: 'cod',
    },
    order_items: [],
  },
  {
    id: 1002,
    brand: 'Shein',
    status: 'In Progress',
    total_price: 5400,
    delivery_time: daysFromNowIso(5),
    created_at: daysAgoIso(1),
    customer: {
      name: 'John Smith',
      address: '221B Demo Avenue',
      city: 'Delhi',
      phone_number: '9123456780',
      email: 'john@example.com',
      payment_method: 'paid_on_website',
    },
    order_items: [],
  },
  {
    id: 1003,
    brand: 'Cider',
    status: 'Completed',
    total_price: 4650,
    delivery_time: daysFromNowIso(2),
    created_at: daysAgoIso(4),
    customer: {
      name: 'Mina Patel',
      address: '8 Demo Lane',
      city: 'Bengaluru',
      phone_number: '9988776655',
      email: 'mina@example.com',
      payment_method: 'bank_transfer',
    },
    order_items: [],
  },
]

const [p1, p2, p3, p4] = demoProducts
const o1 = demoOrders[0]
const o2 = demoOrders[1]
const o3 = demoOrders[2]

o1.order_items = [
  mkOrderItem({
    id: 5001,
    orderId: o1.id,
    product: p1,
    variant: p1.variants[0],
    productQuantity: 2,
    shipmentId: 7001,
  }),
  mkOrderItem({
    id: 5002,
    orderId: o1.id,
    product: p2,
    variant: p2.variants[1],
    productQuantity: 1,
    shipmentId: 7001,
  }),
]

o2.order_items = [
  mkOrderItem({
    id: 5003,
    orderId: o2.id,
    product: p3,
    variant: p3.variants[0],
    productQuantity: 3,
    shipmentId: 7002,
  }),
]

o3.order_items = [
  mkOrderItem({
    id: 5004,
    orderId: o3.id,
    product: p4,
    variant: p4.variants[0],
    productQuantity: 2,
    shipmentId: 7003,
  }),
]

export const demoShipments = [
  {
    id: 7001,
    brand: 'zara',
    shipment_charges: 350,
    shipment_description: 'Demo shipment for order #1001.',
    arriving_time_date: daysFromNowIso(7),
    created_at: daysAgoIso(1),
    total_price_variant: 5550,
    shipment_quantity: 2,
    order_items: o1.order_items,
  },
  {
    id: 7002,
    brand: 'Shein',
    shipment_charges: 450,
    shipment_description: 'Demo shipment for order #1002.',
    arriving_time_date: daysFromNowIso(6),
    created_at: daysAgoIso(0),
    total_price_variant: 6000,
    shipment_quantity: 3,
    order_items: o2.order_items,
  },
  {
    id: 7003,
    brand: 'Cider',
    shipment_charges: 250,
    shipment_description: 'Demo shipment for order #1003.',
    arriving_time_date: daysFromNowIso(8),
    created_at: daysAgoIso(2),
    total_price_variant: 5200,
    shipment_quantity: 2,
    order_items: o3.order_items,
  },
]

// For the shipment "view" page rows expect each order item to also contain:
// - `order.status`
// - `order.total_price`
// - `order.delivery_time`
export const demoShipmentViewData = demoShipments.map((shipment) => {
  const enrichedOrderItems = shipment.order_items.map((oi) => {
    const order = demoOrders.find((o) => o.id === oi.order_id)
    return {
      ...oi,
      created_at: shipment.created_at,
      order: order
        ? {
            delivery_time: order.delivery_time,
            status: order.status,
            total_price: order.total_price,
          }
        : {},
    }
  })

  return {
    ...shipment,
    order_items: enrichedOrderItems,
  }
})

export const demoDashboardStats = {
  totalShipments: demoShipments.length,
  totalOrders: demoOrders.length,
  totalProducts: demoProducts.length,
  totalProductSelling: demoOrders.reduce((acc, o) => acc + (o.total_price || 0), 0),
  totalProductCost: demoProducts.reduce((acc, p) => {
    const sum = (p.variants || []).reduce((a, v) => a + (v.product_cost || 0), 0)
    return acc + sum
  }, 0),
  totalShipmentCharges: demoShipments.reduce(
    (acc, s) => acc + (s.shipment_charges || 0),
    0
  ),
  grossProfit: 12000,
  netProfit: 9000,
  loading: false,
}

export const demoOrderItemsFlat = demoOrders.flatMap((o) => o.order_items)

