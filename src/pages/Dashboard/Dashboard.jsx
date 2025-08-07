import React from "react";
import CalendarCard from '../../components/UI/CalendarCard';
import SummaryCard from "../../components/SummaryCard";
import ProfileCard from "../../components/ProfileCard";
import OnBoardingStatus from "../../components/OnBoardingStatus";
import Checklist from "../../components/Checklist";
import GraphCard from "../../components/UI/GraphCard";


const Dashboard = () => {
    return (
        <div className="p-6 grid grid-cols-12 gap-6">
            {/* Left Section */}
            <div className="col-span-8 space-y-6">
                <CalendarCard />
                <SummaryCard />
            </div>

            {/* Right Section */}
            <div className="col-span-4 space-y-6">
                <ProfileCard />
                <OnBoardingStatus />
                <Checklist />
                <GraphCard />
            </div>
        </div>
    );
};

export default Dashboard;
