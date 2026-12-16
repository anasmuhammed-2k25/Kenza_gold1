import "./NavBar.css";
import {
    Search,
    ShoppingBag,
    Heart,
    User,
    Menu,
    ChevronDown,
    Gem,
} from "lucide-react";

export default function Navbar() {
    return (
        <>
            <div className="topbar">
                <div className="ticker">
                    <span>REGISTER TO ENJOY 10% OFF YOUR FIRST ONLINE ORDER</span>
                    <span>✦</span>
                    <span>FREE DELIVERY FOR NEXT 3 ORDERS</span>
                    <span>✦</span>
                    <span>20% OFF NEW COLLECTION</span>
                    <span>✦</span>
                    <span>UP TO 30% OFF EVERYTHING</span>
                </div>
            </div>

            <header className="navbar">
                <div className="nav-left">
                    <a href="#">
                        HOME <ChevronDown size={10} />
                    </a>

                    <a href="#">
                        CATEGORIES <ChevronDown size={10} />
                    </a>

                    <a href="#">
                        BLOG <ChevronDown size={10} />
                    </a>

                    <a href="#">CONTACT</a>
                </div>

<div className="logo">
    <Gem size={34} strokeWidth={1.5} />

    <div className="logo-text">
        <h2>KENZA</h2>
        <p>Gold & Diamonds</p>
    </div>
</div>

                <div className="nav-right">
                    <Search size={22} />

                    <div className="icon">
                        <ShoppingBag size={22} />
                    </div>

                    <div className="icon heart">
                        <Heart size={22} />
                        <span>27</span>
                    </div>

                    <User size={22} />

                    <Menu size={24} />
                </div>
            </header>
        </>
    );
}