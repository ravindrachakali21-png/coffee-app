import { useState } from 'react'
import OnboardingScreen from './screens/OnboardingScreen'
import HomeScreen from './screens/HomeScreen'
import DetailScreen from './screens/DetailScreen'
import OrderScreen from './screens/OrderScreen'
import DeliveryScreen from './screens/DeliveryScreen'

const SCREENS = {
  ONBOARDING: 'onboarding',
  HOME: 'home',
  DETAIL: 'detail',
  ORDER: 'order',
  DELIVERY: 'delivery',
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.ONBOARDING)
  const [selectedCoffee, setSelectedCoffee] = useState(null)

  return (
    <div className="phone-container">
      {screen === SCREENS.ONBOARDING && (
        <OnboardingScreen onNext={() => setScreen(SCREENS.HOME)} />
      )}
      {screen === SCREENS.HOME && (
        <HomeScreen
          onSelectCoffee={(coffee) => {
            setSelectedCoffee(coffee)
            setScreen(SCREENS.DETAIL)
          }}
        />
      )}
      {screen === SCREENS.DETAIL && selectedCoffee && (
        <DetailScreen
          coffee={selectedCoffee}
          onBack={() => setScreen(SCREENS.HOME)}
          onOrder={(coffee) => {
            setSelectedCoffee(coffee)
            setScreen(SCREENS.ORDER)
          }}
        />
      )}
      {screen === SCREENS.ORDER && selectedCoffee && (
        <OrderScreen
          coffee={selectedCoffee}
          onBack={() => setScreen(SCREENS.DETAIL)}
          onPlaceOrder={() => setScreen(SCREENS.DELIVERY)}
        />
      )}
      {screen === SCREENS.DELIVERY && (
        <DeliveryScreen onBack={() => setScreen(SCREENS.HOME)} />
      )}
    </div>
  )
}
