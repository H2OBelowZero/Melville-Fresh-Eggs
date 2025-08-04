import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Calendar, Truck, Check, CreditCard } from 'lucide-react';

const EggBusinessWebsite = () => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [nextDeliveryDate, setNextDeliveryDate] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [referralApplied, setReferralApplied] = useState(false);
  const [bonusEggs, setBonusEggs] = useState(0);

  const eggPackages = [
    { id: 1, quantity: 15, price: 50, image: '🥚🥚🥚' },
    { id: 2, quantity: 30, price: 80, image: '🥚🥚🥚🥚🥚🥚' },
    { id: 3, quantity: 60, price: 150, image: '🥚🥚🥚🥚🥚🥚🥚🥚' }
  ];

  // Calculate next Friday
  useEffect(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const daysUntilFriday = (5 - dayOfWeek + 7) % 7;
    const nextFriday = new Date(today);
    nextFriday.setDate(today.getDate() + (daysUntilFriday === 0 ? 7 : daysUntilFriday));
    setNextDeliveryDate(nextFriday.toLocaleDateString('en-ZA', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }));
  }, []);

  const addToCart = (pkg) => {
    const existingItem = cart.find(item => item.id === pkg.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === pkg.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...pkg, quantity: 1 }]);
    }
  };

  const updateCartQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity <= 0 ? null : { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const packageData = eggPackages.find(pkg => pkg.id === item.id);
      return total + (item.quantity * packageData.price);
    }, 0);
  };

  const getTotalEggs = () => {
    const cartEggs = cart.reduce((total, item) => {
      const packageData = eggPackages.find(pkg => pkg.id === item.id);
      return total + (item.quantity * packageData.quantity);
    }, 0);
    return cartEggs + bonusEggs;
  };

  const applyReferralCode = () => {
    if (referralCode.toLowerCase() === 'refer' && !referralApplied) {
      setBonusEggs(6);
      setReferralApplied(true);
    }
  };

  const handleCheckout = () => {
    setShowCheckout(true);
    setShowCart(false);
  };

  const handlePayment = () => {
    setOrderComplete(true);
    setShowCheckout(false);
    setCart([]);
    setReferralCode('');
    setReferralApplied(false);
    setBonusEggs(0);
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Confirmed!</h2>
          <p className="text-gray-600 mb-6">Thank you for your order. Your fresh eggs will be delivered on {nextDeliveryDate}.</p>
          <button 
            onClick={() => setOrderComplete(false)}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6">
              <h2 className="text-2xl font-bold text-white">Checkout</h2>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="border-b pb-4">
                <h3 className="text-lg font-semibold mb-3">Order Summary</h3>
                {cart.map(item => {
                  const packageData = eggPackages.find(pkg => pkg.id === item.id);
                  return (
                    <div key={item.id} className="flex justify-between items-center mb-2">
                      <span>{item.quantity}x Tray of {packageData.quantity} eggs</span>
                      <span className="font-semibold">R{(item.quantity * packageData.price)}</span>
                    </div>
                  );
                })}
                {bonusEggs > 0 && (
                  <div className="flex justify-between items-center mb-2 text-green-600">
                    <span>Referral Bonus</span>
                    <span className="font-semibold">+{bonusEggs} eggs (FREE)</span>
                  </div>
                )}
                <div className="border-t pt-2 mt-3">
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total: {getTotalEggs()} eggs {bonusEggs > 0 && <span className="text-green-600">(+{bonusEggs} bonus)</span>}</span>
                    <span>R{getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 text-blue-700">
                  <Truck className="w-5 h-5" />
                  <span className="font-semibold">Delivery Information</span>
                </div>
                <p className="text-blue-600 mt-1">Your order will be delivered on {nextDeliveryDate}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Customer Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Full Name" className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
                  <input type="email" placeholder="Email Address" className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
                  <input type="tel" placeholder="Phone Number" className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
                  <input type="text" placeholder="Delivery Address" className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 md:col-span-2" />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Payment Information</h3>
                <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">Secure payment processing would be integrated here</p>
                  <p className="text-sm text-gray-500">Payment methods: Card, EFT, Cash on Delivery</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <button 
                  onClick={() => setShowCheckout(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Back to Cart
                </button>
                <button 
                  onClick={handlePayment}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Complete Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="text-3xl">🥚</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Fresh Farm Eggs</h1>
                <p className="text-sm text-gray-600">Premium quality, delivered fresh</p>
              </div>
            </div>
            
            <button 
              onClick={() => setShowCart(!showCart)}
              className="relative bg-amber-500 hover:bg-amber-600 text-white p-3 rounded-full transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Farm Fresh Eggs
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Premium quality eggs • Delivered every Friday
          </p>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
            <div className="flex items-center justify-center space-x-2 text-green-700">
              <Calendar className="w-6 h-6" />
              <span className="text-lg font-semibold">Next Delivery: {nextDeliveryDate}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalogue */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Choose Your Egg Package</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eggPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{pkg.image}</div>
                    <h4 className="text-2xl font-bold text-gray-800 mb-2">
                      {pkg.quantity} Eggs
                    </h4>
                    <div className="text-3xl font-bold text-amber-600">
                      R{pkg.price}
                    </div>
                    <p className="text-gray-500 text-sm">
                      Fixed price package
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => addToCart(pkg)}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Your Cart</h3>
                <button 
                  onClick={() => setShowCart(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item) => (
                      <div key={item.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold">Tray of {item.quantity} eggs</h4>
                            <p className="text-gray-600">R{eggPackages.find(pkg => pkg.id === item.id)?.price} each</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            ×
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <button 
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="bg-gray-200 hover:bg-gray-300 p-1 rounded"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-semibold">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="bg-gray-200 hover:bg-gray-300 p-1 rounded"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <div className="text-right">
                            <div className="font-semibold">
                              R{(item.quantity * eggPackages.find(pkg => pkg.id === item.id)?.price)}
                            </div>
                            <div className="text-sm text-gray-500">
                              {item.quantity * eggPackages.find(pkg => pkg.id === item.id)?.quantity} eggs
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Referral Code Section */}
                  <div className="bg-blue-50 rounded-lg p-4 mb-6">
                    <h4 className="font-semibold text-blue-800 mb-2">Have a Referral Code?</h4>
                    <div className="flex space-x-2">
                      <input 
                        type="text" 
                        placeholder="Enter referral code"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value)}
                        className="flex-1 border border-blue-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
                        disabled={referralApplied}
                      />
                      <button 
                        onClick={applyReferralCode}
                        disabled={referralApplied || !referralCode}
                        className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {referralApplied && (
                      <p className="text-green-600 mt-2 font-semibold">🎉 +6 bonus eggs added!</p>
                    )}
                    <p className="text-blue-600 text-sm mt-1">
                      Refer a friend and get 6 extra eggs free!
                    </p>
                  </div>
                  
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total: {getTotalEggs()} eggs {bonusEggs > 0 && <span className="text-green-600">(+{bonusEggs} bonus)</span>}</span>
                      <span>R{getTotalPrice().toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-4xl mb-4">🥚</div>
          <h4 className="text-2xl font-bold mb-4">Fresh Farm Eggs</h4>
          <p className="text-gray-300 mb-4">
            Premium quality eggs delivered fresh to your door every Friday
          </p>
          <p className="text-gray-400">
            Contact us: info@freshfarmeggs.co.za | 012 345 6789
          </p>
        </div>
      </footer>
    </div>
  );
};

export default EggBusinessWebsite;