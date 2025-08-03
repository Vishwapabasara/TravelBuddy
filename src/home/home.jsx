import React, { useState } from 'react';
import { MapPin, DollarSign, Calendar, Users, Plane, Hotel, Camera, Utensils } from 'lucide-react';

const AITravelPlanner = () => {
  const [formData, setFormData] = useState({
    budget: '',
    duration: '',
    travelers: '1',
    travelDate: ''
  });
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);

  // AI recommendations based on budget with auto-generated destinations
  const generateRecommendations = (budget, duration, travelers) => {
    const budgetNum = parseInt(budget);
    const durationNum = parseInt(duration);
    const travelersNum = parseInt(travelers);
    
    // Calculate per-person daily budget in LKR
    const dailyBudgetPerPerson = budgetNum / (durationNum * travelersNum);
    const accommodationBudget = Math.round(budgetNum * 0.4);
    const activityBudget = Math.round(budgetNum * 0.3);
    const foodBudget = Math.round(budgetNum * 0.2);
    const transportBudget = Math.round(budgetNum * 0.1);
    
    // Calculate per-night accommodation budget
    const accommodationPerNight = Math.round(accommodationBudget / durationNum);
    const activityBudgetPerDay = Math.round(activityBudget / durationNum);
    const foodBudgetPerDay = Math.round(foodBudget / durationNum);
    
    let level, destinations;
    
    // Generate destination recommendations based on budget
    if (dailyBudgetPerPerson >= 15000) {
      level = 'luxury';
      destinations = [
        { name: 'Sigiriya & Dambulla', type: 'Cultural Heritage', reason: 'Luxury resorts with ancient rock fortress views' },
        { name: 'Bentota & Galle', type: 'Beach & History', reason: 'Premium beach resorts and colonial fort exploration' },
        { name: 'Nuwara Eliya & Kandy', type: 'Hill Country & Culture', reason: 'Luxury tea estate stays and sacred temple visits' }
      ];
    } else if (dailyBudgetPerPerson >= 7500) {
      level = 'mid-range';
      destinations = [
        { name: 'Kandy & Peradeniya', type: 'Cultural & Nature', reason: 'Comfortable hotels near Temple of Tooth and botanical gardens' },
        { name: 'Ella & Bandarawela', type: 'Hill Country', reason: 'Boutique stays with tea plantation and Nine Arch Bridge' },
        { name: 'Mirissa & Weligama', type: 'Coastal', reason: 'Beach hotels with whale watching and surfing opportunities' }
      ];
    } else {
      level = 'budget';
      destinations = [
        { name: 'Anuradhapura & Mihintale', type: 'Ancient Cities', reason: 'Budget guesthouses near sacred ancient ruins' },
        { name: 'Negombo & Kalpitiya', type: 'Beach & Lagoon', reason: 'Affordable beach stays with dolphin watching' },
        { name: 'Polonnaruwa & Minneriya', type: 'Heritage & Safari', reason: 'Budget lodges with ancient city tours and elephant safaris' }
      ];
    }

    // Generate accommodations that fit within the accommodation budget
    const generateAccommodations = () => {
      const maxPricePerNight = accommodationPerNight;
      
      if (level === 'luxury') {
        return {
          type: 'Luxury Hotels & Resorts',
          options: [
            { 
              name: 'Heritance Kandalama', 
              price: `LKR ${Math.round(maxPricePerNight * 0.8).toLocaleString()}-${maxPricePerNight.toLocaleString()}/night`, 
              rating: 5, 
              amenities: ['Infinity Pool', 'Spa', 'Nature Reserve', 'Fine Dining'],
              budgetFit: 'Perfect fit for your budget'
            },
            { 
              name: 'Jetwing Vil Uyana', 
              price: `LKR ${Math.round(maxPricePerNight * 0.7).toLocaleString()}-${Math.round(maxPricePerNight * 0.9).toLocaleString()}/night`, 
              rating: 5, 
              amenities: ['Private Villas', 'Bird Watching', 'Organic Garden'],
              budgetFit: 'Within your budget range'
            },
            { 
              name: 'Cape Weligama Resort', 
              price: `LKR ${Math.round(maxPricePerNight * 0.85).toLocaleString()}-${maxPricePerNight.toLocaleString()}/night`, 
              rating: 4.8, 
              amenities: ['Ocean View', 'Private Beach', 'Clifftop Location'],
              budgetFit: 'Matches your budget perfectly'
            }
          ]
        };
      } else if (level === 'mid-range') {
        return {
          type: 'Comfortable Hotels & Boutique Stays',
          options: [
            { 
              name: 'Hotel Suisse Kandy', 
              price: `LKR ${Math.round(maxPricePerNight * 0.6).toLocaleString()}-${Math.round(maxPricePerNight * 0.8).toLocaleString()}/night`, 
              rating: 4.2, 
              amenities: ['Lake View', 'Restaurant', 'Cultural Shows'],
              budgetFit: 'Great value within your budget'
            },
            { 
              name: '98 Acres Resort Ella', 
              price: `LKR ${Math.round(maxPricePerNight * 0.7).toLocaleString()}-${Math.round(maxPricePerNight * 0.9).toLocaleString()}/night`, 
              rating: 4.5, 
              amenities: ['Tea Plantation Views', 'Organic Restaurant', 'Nature Walks'],
              budgetFit: 'Perfect for your budget'
            },
            { 
              name: 'Mandara Resort Mirissa', 
              price: `LKR ${Math.round(maxPricePerNight * 0.5).toLocaleString()}-${Math.round(maxPricePerNight * 0.7).toLocaleString()}/night`, 
              rating: 4.0, 
              amenities: ['Beach Access', 'Pool', 'Whale Watching Tours'],
              budgetFit: 'Excellent value for money'
            }
          ]
        };
      } else {
        return {
          type: 'Budget-Friendly Accommodations',
          options: [
            { 
              name: 'Backpack Lanka Hostel', 
              price: `LKR ${Math.round(maxPricePerNight * 0.3).toLocaleString()}-${Math.round(maxPricePerNight * 0.5).toLocaleString()}/night`, 
              rating: 4.1, 
              amenities: ['Shared Kitchen', 'Common Area', 'Travel Desk'],
              budgetFit: 'Saves money for activities'
            },
            { 
              name: 'Green Garden Guesthouse', 
              price: `LKR ${Math.round(maxPricePerNight * 0.4).toLocaleString()}-${Math.round(maxPricePerNight * 0.6).toLocaleString()}/night`, 
              rating: 3.8, 
              amenities: ['Family Run', 'Home Cooked Meals', 'Garden Setting'],
              budgetFit: 'Affordable and authentic'
            },
            { 
              name: 'Coconut Tree Hill Lodge', 
              price: `LKR ${Math.round(maxPricePerNight * 0.2).toLocaleString()}-${Math.round(maxPricePerNight * 0.4).toLocaleString()}/night`, 
              rating: 4.0, 
              amenities: ['Beach Access', 'Bicycle Rental', 'Local Experience'],
              budgetFit: 'Maximum budget efficiency'
            }
          ]
        };
      }
    };

    // Generate activities that fit within the activity budget
    const generateActivities = () => {
      const maxActivityBudget = activityBudgetPerDay;
      
      if (level === 'luxury') {
        return [
          { 
            name: 'Private Helicopter Tour', 
            price: `LKR ${Math.round(maxActivityBudget * 2).toLocaleString()}-${Math.round(maxActivityBudget * 3).toLocaleString()}`, 
            type: 'Adventure', 
            description: 'Aerial views of cultural triangle and tea estates',
            budgetNote: 'Special experience worth 2-3 days activity budget'
          },
          { 
            name: 'Luxury Train Journey First Class', 
            price: `LKR ${Math.round(maxActivityBudget * 0.8).toLocaleString()}-${maxActivityBudget.toLocaleString()}`, 
            type: 'Scenic', 
            description: 'Kandy to Ella first-class observation car',
            budgetNote: 'Perfect fit for daily activity budget'
          },
          { 
            name: 'Private Wildlife Safari', 
            price: `LKR ${Math.round(maxActivityBudget * 0.6).toLocaleString()}-${Math.round(maxActivityBudget * 0.9).toLocaleString()}`, 
            type: 'Wildlife', 
            description: 'Exclusive jeep safari in Yala National Park',
            budgetNote: 'Great value within daily budget'
          },
          { 
            name: 'Traditional Ayurveda Spa', 
            price: `LKR ${Math.round(maxActivityBudget * 0.7).toLocaleString()}-${Math.round(maxActivityBudget * 0.9).toLocaleString()}`, 
            type: 'Wellness', 
            description: 'Authentic treatments at heritage spa',
            budgetNote: 'Fits comfortably in activity budget'
          }
        ];
      } else if (level === 'mid-range') {
        return [
          { 
            name: 'Temple of the Tooth & Cultural Show', 
            price: `LKR ${Math.round(maxActivityBudget * 0.3).toLocaleString()}-${Math.round(maxActivityBudget * 0.5).toLocaleString()}`, 
            type: 'Cultural', 
            description: 'Sacred temple visit with traditional dance performance',
            budgetNote: 'Affordable cultural experience'
          },
          { 
            name: 'Tea Factory & Plantation Tour', 
            price: `LKR ${Math.round(maxActivityBudget * 0.4).toLocaleString()}-${Math.round(maxActivityBudget * 0.6).toLocaleString()}`, 
            type: 'Cultural', 
            description: 'Learn about Ceylon tea with tastings',
            budgetNote: 'Great value educational tour'
          },
          { 
            name: 'Whale Watching Boat Trip', 
            price: `LKR ${Math.round(maxActivityBudget * 0.5).toLocaleString()}-${Math.round(maxActivityBudget * 0.7).toLocaleString()}`, 
            type: 'Wildlife', 
            description: 'Blue whale and dolphin watching from Mirissa',
            budgetNote: 'Perfect for your activity budget'
          },
          { 
            name: 'Sigiriya Rock Fortress Climb', 
            price: `LKR ${Math.round(maxActivityBudget * 0.6).toLocaleString()}-${Math.round(maxActivityBudget * 0.8).toLocaleString()}`, 
            type: 'Adventure', 
            description: 'Climb ancient rock fortress with guide',
            budgetNote: 'Iconic experience within budget'
          }
        ];
      } else {
        return [
          { 
            name: 'Local Village Bicycle Tour', 
            price: `LKR ${Math.round(maxActivityBudget * 0.3).toLocaleString()}-${Math.round(maxActivityBudget * 0.5).toLocaleString()}`, 
            type: 'Cultural', 
            description: 'Explore rural life and local traditions',
            budgetNote: 'Authentic experience, great value'
          },
          { 
            name: 'Beach Day & Snorkeling', 
            price: `LKR ${Math.round(maxActivityBudget * 0.2).toLocaleString()}-${Math.round(maxActivityBudget * 0.4).toLocaleString()}`, 
            type: 'Leisure', 
            description: 'Enjoy pristine beaches and coral reefs',
            budgetNote: 'Budget-friendly beach day'
          },
          { 
            name: 'Spice Garden & Cooking Class', 
            price: `LKR ${Math.round(maxActivityBudget * 0.4).toLocaleString()}-${Math.round(maxActivityBudget * 0.6).toLocaleString()}`, 
            type: 'Cultural', 
            description: 'Learn about spices and cook traditional curry',
            budgetNote: 'Interactive cultural experience'
          },
          { 
            name: 'Ancient Temple Circuit', 
            price: `LKR ${Math.round(maxActivityBudget * 0.2).toLocaleString()}-${Math.round(maxActivityBudget * 0.3).toLocaleString()}`, 
            type: 'Cultural', 
            description: 'Visit multiple ancient Buddhist temples',
            budgetNote: 'Very affordable spiritual journey'
          }
        ];
      }
    };

    // Generate dining that fits within the food budget
    const generateDining = () => {
      const maxFoodBudgetPerDay = foodBudgetPerDay;
      const avgMealBudget = Math.round(maxFoodBudgetPerDay / 3); // 3 meals per day
      
      if (level === 'luxury') {
        return [
          { 
            name: 'Ministry of Crab', 
            price: `LKR ${Math.round(avgMealBudget * 2).toLocaleString()}-${Math.round(avgMealBudget * 3).toLocaleString()}/person`, 
            cuisine: 'Sri Lankan Seafood', 
            description: 'World-famous crab restaurant experience',
            budgetNote: 'Special dinner, 2-3 meals budget'
          },
          { 
            name: 'The Lagoon Restaurant', 
            price: `LKR ${Math.round(avgMealBudget * 1.5).toLocaleString()}-${Math.round(avgMealBudget * 2).toLocaleString()}/person`, 
            cuisine: 'International Fine Dining', 
            description: 'Upscale dining with fusion cuisine',
            budgetNote: 'Perfect for lunch/dinner budget'
          },
          { 
            name: 'Heritage Hotel Restaurant', 
            price: `LKR ${Math.round(avgMealBudget * 1.2).toLocaleString()}-${Math.round(avgMealBudget * 1.8).toLocaleString()}/person`, 
            cuisine: 'Sri Lankan Gourmet', 
            description: 'Traditional cuisine in luxury setting',
            budgetNote: 'Fits well in meal budget'
          }
        ];
      } else if (level === 'mid-range') {
        return [
          { 
            name: 'Upali\'s Restaurant', 
            price: `LKR ${Math.round(avgMealBudget * 0.8).toLocaleString()}-${Math.round(avgMealBudget * 1.2).toLocaleString()}/person`, 
            cuisine: 'Authentic Sri Lankan', 
            description: 'Famous for traditional rice and curry',
            budgetNote: 'Perfect for regular meals'
          },
          { 
            name: 'Café Mocha', 
            price: `LKR ${Math.round(avgMealBudget * 0.6).toLocaleString()}-${Math.round(avgMealBudget * 1).toLocaleString()}/person`, 
            cuisine: 'Continental & Local', 
            description: 'Popular café with varied menu',
            budgetNote: 'Great for breakfast/lunch'
          },
          { 
            name: 'Galle Fort Roof Café', 
            price: `LKR ${Math.round(avgMealBudget * 0.7).toLocaleString()}-${Math.round(avgMealBudget * 1.1).toLocaleString()}/person`, 
            cuisine: 'International', 
            description: 'Scenic dining with fort views',
            budgetNote: 'Good value with views'
          }
        ];
      } else {
        return [
          { 
            name: 'Local Rice & Curry Shops', 
            price: `LKR ${Math.round(avgMealBudget * 0.3).toLocaleString()}-${Math.round(avgMealBudget * 0.5).toLocaleString()}/meal`, 
            cuisine: 'Traditional Sri Lankan', 
            description: 'Authentic rice and curry with multiple curries',
            budgetNote: 'Excellent value, authentic taste'
          },
          { 
            name: 'Street Food Markets', 
            price: `LKR ${Math.round(avgMealBudget * 0.2).toLocaleString()}-${Math.round(avgMealBudget * 0.4).toLocaleString()}/meal`, 
            cuisine: 'Street Food', 
            description: 'Kottu roti, hoppers, and local snacks',
            budgetNote: 'Very budget-friendly'
          },
          { 
            name: 'Village Home Meals', 
            price: `LKR ${Math.round(avgMealBudget * 0.4).toLocaleString()}-${Math.round(avgMealBudget * 0.7).toLocaleString()}/meal`, 
            cuisine: 'Home Cooking', 
            description: 'Traditional meals with local families',
            budgetNote: 'Cultural experience + great value'
          }
        ];
      }
    };

    return {
      budgetBreakdown: {
        total: budgetNum,
        dailyPerPerson: Math.round(dailyBudgetPerPerson),
        accommodation: accommodationBudget,
        activities: activityBudget,
        food: foodBudget,
        transport: transportBudget
      },
      destinations: destinations,
      accommodations: generateAccommodations(),
      activities: generateActivities(),
      dining: generateDining(),
      tips: [
        `With LKR ${budgetNum.toLocaleString()}, you're in the ${level} travel category.`,
        `Your accommodation budget of LKR ${accommodationBudget.toLocaleString()} allows ${accommodationPerNight.toLocaleString()}/night stays.`,
        `Daily activity budget of LKR ${activityBudgetPerDay.toLocaleString()} enables great experiences.`,
        `Food budget of LKR ${foodBudgetPerDay.toLocaleString()}/day covers all meals comfortably.`,
        `Transport budget of LKR ${transportBudget.toLocaleString()} covers domestic travel efficiently.`,
        `Book accommodations early for better rates, especially during peak season.`,
        `Consider package deals that combine multiple activities for better value.`
      ]
    };
  };

  const handleSubmit = async () => {
    if (!formData.budget || !formData.duration) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const recs = generateRecommendations(
        formData.budget,
        formData.duration,
        formData.travelers
      );
      setRecommendations(recs);
      setLoading(false);
    }, 2000);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <Plane className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-600 mr-2 sm:mr-3" />
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">Sri Lanka Travel Planner</h1>
          </div>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-xl lg:max-w-2xl mx-auto px-4">
            Discover the beauty of Sri Lanka with personalized travel recommendations based on your budget. 
            Our AI suggests the perfect accommodations, activities, and dining options across the island.
          </p>
        </div>

        {/* Input Form */}
        <div className="max-w-sm sm:max-w-2xl lg:max-w-4xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 lg:p-8 mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center">
            <MapPin className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-indigo-600" />
            Plan Your Perfect Trip
          </h2>
          
          <div className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="sm:col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="h-4 w-4 inline mr-1" />
                  Total Budget (LKR) *
                </label>
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  placeholder="e.g., 50000"
                  className="w-full px-3 sm:px-4 py-3 sm:py-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 touch-manipulation"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Duration (days) *
                </label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  placeholder="e.g., 7"
                  min="1"
                  max="30"
                  className="w-full px-3 sm:px-4 py-3 sm:py-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 touch-manipulation"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="h-4 w-4 inline mr-1" />
                  Number of Travelers
                </label>
                <select
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-3 sm:py-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 touch-manipulation"
                >
                  <option value="1">1 person</option>
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4">4 people</option>
                  <option value="5">5+ people</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Travel Date
                </label>
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-3 sm:py-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 touch-manipulation"
                />
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-lg text-base sm:text-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white mr-2"></div>
                  <span className="text-sm sm:text-base">AI is planning your trip...</span>
                </div>
              ) : (
                'Get AI Recommendations'
              )}
            </button>
          </div>
        </div>

        {/* Recommendations */}
        {recommendations && (
          <div className="max-w-sm sm:max-w-4xl lg:max-w-6xl mx-auto space-y-6 sm:space-y-8">
            {/* Budget Breakdown */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center">
                <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-green-600" />
                Budget Breakdown
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                <div className="text-center p-3 sm:p-4 bg-green-50 rounded-lg">
                  <div className="text-lg sm:text-2xl font-bold text-green-600">LKR {recommendations.budgetBreakdown.total.toLocaleString()}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Total Budget</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-blue-50 rounded-lg">
                  <div className="text-lg sm:text-2xl font-bold text-blue-600">LKR {recommendations.budgetBreakdown.dailyPerPerson.toLocaleString()}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Daily/Person</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-purple-50 rounded-lg sm:col-span-1 lg:col-span-1">
                  <div className="text-lg sm:text-2xl font-bold text-purple-600">LKR {recommendations.budgetBreakdown.accommodation.toLocaleString()}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Accommodation</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-indigo-50 rounded-lg">
                  <div className="text-lg sm:text-2xl font-bold text-indigo-600">LKR {recommendations.budgetBreakdown.activities.toLocaleString()}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Activities</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-orange-50 rounded-lg">
                  <div className="text-lg sm:text-2xl font-bold text-orange-600">LKR {recommendations.budgetBreakdown.food.toLocaleString()}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Food & Dining</div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="inline-block p-3 bg-teal-50 rounded-lg">
                  <div className="text-base sm:text-lg font-bold text-teal-600">LKR {recommendations.budgetBreakdown.transport.toLocaleString()}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Transportation</div>
                </div>
              </div>
            </div>

            {/* Destination Recommendations */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-emerald-600" />
                AI Recommended Destinations
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Based on your budget, here are the perfect Sri Lankan destinations for you:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {recommendations.destinations.map((destination, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition duration-300 bg-gradient-to-br from-emerald-50 to-teal-50">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">{destination.name}</h4>
                    <div className="text-sm sm:text-base text-emerald-600 font-medium mb-2">{destination.type}</div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-3">{destination.reason}</p>
                    <div className="inline-block bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded">
                      Budget Match
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Accommodations */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center">
                <Hotel className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-blue-600" />
                Recommended Accommodations
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{recommendations.accommodations.type}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {recommendations.accommodations.options.map((hotel, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition duration-300">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">{hotel.name}</h4>
                    <div className="text-sm sm:text-base text-indigo-600 font-medium mb-2">{hotel.price}</div>
                    <div className="flex items-center mb-3">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm sm:text-base text-gray-600 ml-1">{hotel.rating}/5</span>
                    </div>
                    <div className="space-y-1 mb-3">
                      {hotel.amenities.map((amenity, idx) => (
                        <span key={idx} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mr-1 mb-1">
                          {amenity}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded">
                      {hotel.budgetFit}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center">
                <Camera className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-purple-600" />
                Things to Do
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {recommendations.activities.map((activity, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition duration-300">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                      <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 sm:mb-0">{activity.name}</h4>
                      <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded self-start">{activity.type}</span>
                    </div>
                    <div className="text-sm sm:text-base text-purple-600 font-medium mb-2">{activity.price}</div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-3">{activity.description}</p>
                    <div className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
                      {activity.budgetNote}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dining */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center">
                <Utensils className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-orange-600" />
                Dining Recommendations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {recommendations.dining.map((restaurant, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition duration-300">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">{restaurant.name}</h4>
                    <div className="text-sm sm:text-base text-orange-600 font-medium mb-2">{restaurant.price}</div>
                    <div className="text-xs sm:text-sm text-gray-600 mb-2">Cuisine: {restaurant.cuisine}</div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-3">{restaurant.description}</p>
                    <div className="text-xs text-orange-600 font-medium bg-orange-50 px-2 py-1 rounded">
                      {restaurant.budgetNote}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Tips */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">Sri Lanka Travel Tips</h3>
              <div className="space-y-2 sm:space-y-3">
                {recommendations.tips.map((tip, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-base text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-white rounded-lg border-l-4 border-indigo-500">
                <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-2">Essential Sri Lanka Travel Information:</h4>
                <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                  <li>• Best time to visit: December to March (dry season)</li>
                  <li>• Monsoon seasons: May-September (Southwest), October-January (Northeast)</li>
                  <li>• Currency: Sri Lankan Rupee (LKR) - Cash preferred in rural areas</li>
                  <li>• Languages: Sinhala, Tamil, English widely spoken</li>
                  <li>• Emergency: Police 119, Tourism Hotline 1912</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AITravelPlanner;