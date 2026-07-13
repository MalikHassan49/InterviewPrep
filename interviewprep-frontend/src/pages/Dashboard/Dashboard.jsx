import { useState } from 'react'
import Header from '../../components/Dashboard/Header/Header'
import RecentActivity from '../../components/Dashboard/RecentActivity/RecentActivity'
import Sidebar from '../../components/Dashboard/Sidebar/Sidebar'
import StatsCards from '../../components/Dashboard/StatsCards/StatsCards'
import WelcomeSection from '../../components/Dashboard/WelcomeSection/WelcomeSection'
import './Dashboard.css'
import { useProfile } from '../../hooks/useProfile'
import Loader from '../../components/Loader/Loader'

function Dashboard() {

  const { profileLoading } = useProfile();

  if (profileLoading) {
    return <Loader />;
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <main>
        <Header />
        <section className='dashboard-welcome-section'>
          <WelcomeSection />
          <StatsCards />
          <RecentActivity />
        </section>
      </main>
    </div>
  )
}

export default Dashboard