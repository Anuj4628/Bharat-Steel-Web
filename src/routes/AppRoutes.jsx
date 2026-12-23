import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import SSBenches from '../pages/SSBenches';
import SSBusShelter from '../pages/SSBusShelter';
import SSDustbin from '../pages/SSDustbin';
import SSBicycleStand from '../pages/SSBicycleStand';
import SSBollard from '../pages/SSBollard';
import RailingTurnkeyProject from '../pages/RailingTurnkeyProject';
import SSDesignSteelFurniture from '../pages/SSDesignSteelFurniture';
import SSSafetyDoorAndFrames from '../pages/SSSafetyDoorAndFrames';
import SSDrywallCladdingClamp from '../pages/SSDrywallCladdingClamp';
import SSPipes from '../pages/SSPipes';
import SSSwimmingPoolRailings from '../pages/SSSwimmingPoolRailings';
import Grating from '../pages/Grating';
import TurnkeyProjects from '../pages/TurnkeyProjects';
import ExpansionJoint from '../pages/ExpansionJoint';
import CustomFabrication from '../pages/CustomFabrication';
import SSCornerGuards from '../pages/SSCornerGuards';
import AluminiumGlassRailingProfile from '../pages/AluminiumGlassRailingProfile';
import SSPlanters from '../pages/SSPlanters';
import ResidentialRailing from '../pages/ResidentialRailing';
import SSCladding from '../pages/SSCladding';
import PVDDesignFurniture from '../pages/PVDDesignFurniture';
import MetalWallArt from '../pages/MetalWallArt';
import WaterJetSteelDesign from '../pages/WaterJetSteelDesign';
import PVDCoatedScreens from '../pages/PVDCoatedScreens';
import KitchenProjects from '../pages/KitchenProjects';
import OtherProducts from '../pages/OtherProducts';
import ExteriorSSRailing from '../pages/ExteriorSSRailing';
import Facades from '../pages/Facades';
import Canopy from '../pages/Canopy';
import Pergolas from '../pages/Pergolas';
import SSSwings from '../pages/SSSwings';
import SlidingWindow from '../pages/SlidingWindow';
import Projects from '../pages/Projects';
import Certificates from '../pages/Certificates';
import Contact from '../pages/Contact';
import ValueAddedServices from '../pages/ValueAddedServices';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />

        {/* Canonical SEO Product Routes */}
        <Route path="/products/best-railing-turnkey-projects-mumbai" element={<RailingTurnkeyProject />} />
        <Route path="/products/best-stainless-steel-benches-mumbai" element={<SSBenches />} />
        <Route path="/products/best-stainless-steel-dustbins-mumbai" element={<SSDustbin />} />
        <Route path="/products/best-stainless-steel-bicycle-stands-mumbai" element={<SSBicycleStand />} />
        <Route path="/products/best-stainless-steel-bollards-mumbai" element={<SSBollard />} />
        <Route path="/products/best-stainless-steel-bus-shelters-mumbai" element={<SSBusShelter />} />
        <Route path="/products/best-stainless-steel-design-furniture-mumbai" element={<SSDesignSteelFurniture />} />
        <Route path="/products/best-stainless-steel-safety-doors-frames-mumbai" element={<SSSafetyDoorAndFrames />} />
        <Route path="/products/best-stainless-steel-drywall-stone-cladding-clamps-mumbai" element={<SSDrywallCladdingClamp />} />
        <Route path="/products/best-stainless-steel-pipes-mumbai" element={<SSPipes />} />
        <Route path="/products/best-stainless-steel-swimming-pool-railings-mumbai" element={<SSSwimmingPoolRailings />} />
        <Route path="/products/best-industrial-steel-gratings-mumbai" element={<Grating />} />
        <Route path="/products/best-industrial-turnkey-projects-mumbai" element={<TurnkeyProjects />} />
        <Route path="/products/best-expansion-joints-mumbai" element={<ExpansionJoint />} />
        <Route path="/products/best-custom-metal-fabrication-mumbai" element={<CustomFabrication />} />
        <Route path="/products/best-stainless-steel-corner-guards-mumbai" element={<SSCornerGuards />} />
        <Route path="/products/best-aluminium-glass-railing-profile-mumbai" element={<AluminiumGlassRailingProfile />} />
        <Route path="/products/best-stainless-steel-planters-mumbai" element={<SSPlanters />} />
        <Route path="/products/best-residential-stainless-steel-railings-mumbai" element={<ResidentialRailing />} />
        <Route path="/products/best-stainless-steel-cladding-mumbai" element={<SSCladding />} />
        <Route path="/products/best-pvd-coated-steel-furniture-mumbai" element={<PVDDesignFurniture />} />
        <Route path="/products/best-metal-wall-art-mumbai" element={<MetalWallArt />} />
        <Route path="/products/best-waterjet-cut-steel-designs-mumbai" element={<WaterJetSteelDesign />} />
        <Route path="/products/best-pvd-coated-steel-screens-partitions-mumbai" element={<PVDCoatedScreens />} />
        <Route path="/products/best-stainless-steel-kitchen-projects-mumbai" element={<KitchenProjects />} />
        <Route path="/products/best-stainless-steel-other-products-mumbai" element={<OtherProducts />} />
        <Route path="/products/best-stainless-steel-railings-mumbai" element={<ExteriorSSRailing />} />
        <Route path="/products/best-architectural-facade-systems-mumbai" element={<Facades />} />
        <Route path="/products/best-stainless-steel-canopies-mumbai" element={<Canopy />} />
        <Route path="/products/best-stainless-steel-pergolas-mumbai" element={<Pergolas />} />
        <Route path="/products/best-stainless-steel-swings-mumbai" element={<SSSwings />} />
        <Route path="/products/best-sliding-windows-mumbai" element={<SlidingWindow />} />

        {/* Legacy Route Redirects -> Canonical SEO URLs */}
        <Route path="/products/railing-turnkey-project" element={<Navigate to="/products/best-railing-turnkey-projects-mumbai" replace />} />
        <Route path="/products/ss-benches" element={<Navigate to="/products/best-stainless-steel-benches-mumbai" replace />} />
        <Route path="/products/stainless-steel-garden-bench" element={<Navigate to="/products/best-stainless-steel-benches-mumbai" replace />} />
        <Route path="/products/ss-dustbin" element={<Navigate to="/products/best-stainless-steel-dustbins-mumbai" replace />} />
        <Route path="/products/ss-bicycle-stand" element={<Navigate to="/products/best-stainless-steel-bicycle-stands-mumbai" replace />} />
        <Route path="/products/ss-bollards" element={<Navigate to="/products/best-stainless-steel-bollards-mumbai" replace />} />
        <Route path="/products/ss-bus-shelter" element={<Navigate to="/products/best-stainless-steel-bus-shelters-mumbai" replace />} />
        <Route path="/products/bus-stop-shelter" element={<Navigate to="/products/best-stainless-steel-bus-shelters-mumbai" replace />} />
        <Route path="/products/ss-design-steel-furniture" element={<Navigate to="/products/best-stainless-steel-design-furniture-mumbai" replace />} />
        <Route path="/products/stainless-steel-table-and-chairs" element={<Navigate to="/products/best-stainless-steel-design-furniture-mumbai" replace />} />
        <Route path="/products/ss-safety-door-and-frames" element={<Navigate to="/products/best-stainless-steel-safety-doors-frames-mumbai" replace />} />
        <Route path="/products/stainless-steel-gate-and-grill" element={<Navigate to="/products/best-stainless-steel-safety-doors-frames-mumbai" replace />} />
        <Route path="/products/ss-drywall-stone-cladding-clamp" element={<Navigate to="/products/best-stainless-steel-drywall-stone-cladding-clamps-mumbai" replace />} />
        <Route path="/products/gratings" element={<Navigate to="/products/best-industrial-steel-gratings-mumbai" replace />} />
        <Route path="/products/turnkey-projects" element={<Navigate to="/products/best-industrial-turnkey-projects-mumbai" replace />} />
        <Route path="/products/expansion-joint" element={<Navigate to="/products/best-expansion-joints-mumbai" replace />} />
        <Route path="/products/custom-fabrication" element={<Navigate to="/products/best-custom-metal-fabrication-mumbai" replace />} />
        <Route path="/products/steel-sliding-stretcher" element={<Navigate to="/products/best-custom-metal-fabrication-mumbai" replace />} />
        <Route path="/products/ss-corner-guard" element={<Navigate to="/products/best-stainless-steel-corner-guards-mumbai" replace />} />
        <Route path="/products/ss-planters" element={<Navigate to="/products/best-stainless-steel-planters-mumbai" replace />} />
        <Route path="/products/residential-railing" element={<Navigate to="/products/best-residential-stainless-steel-railings-mumbai" replace />} />
        <Route path="/products/ss-cladding" element={<Navigate to="/products/best-stainless-steel-cladding-mumbai" replace />} />
        <Route path="/products/exterior-ss-cladding" element={<Navigate to="/products/best-stainless-steel-cladding-mumbai" replace />} />
        <Route path="/products/pvd-design-furniture" element={<Navigate to="/products/best-pvd-coated-steel-furniture-mumbai" replace />} />
        <Route path="/products/metal-wall-art" element={<Navigate to="/products/best-metal-wall-art-mumbai" replace />} />
        <Route path="/products/water-jet-steel-design" element={<Navigate to="/products/best-waterjet-cut-steel-designs-mumbai" replace />} />
        <Route path="/products/pvd-coated-screens" element={<Navigate to="/products/best-pvd-coated-steel-screens-partitions-mumbai" replace />} />
        <Route path="/products/exterior-ss-railing" element={<Navigate to="/products/best-stainless-steel-railings-mumbai" replace />} />
        <Route path="/products/ss-pipe-glass-railing" element={<Navigate to="/products/best-stainless-steel-railings-mumbai" replace />} />
        <Route path="/products/facades" element={<Navigate to="/products/best-architectural-facade-systems-mumbai" replace />} />
        <Route path="/products/canopy" element={<Navigate to="/products/best-stainless-steel-canopies-mumbai" replace />} />
        <Route path="/products/glass-canopy-and-shed" element={<Navigate to="/products/best-stainless-steel-canopies-mumbai" replace />} />
        <Route path="/products/pergolas" element={<Navigate to="/products/best-stainless-steel-pergolas-mumbai" replace />} />
        <Route path="/products/ss-swings" element={<Navigate to="/products/best-stainless-steel-swings-mumbai" replace />} />
        <Route path="/products/aluminium-sliding-windows" element={<Navigate to="/products/best-aluminium-sliding-windows-mumbai" replace />} />

        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/services" element={<ValueAddedServices />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
