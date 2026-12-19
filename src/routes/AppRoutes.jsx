import { Route, Routes } from 'react-router-dom';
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
import Grating from '../pages/Grating';
import TurnkeyProjects from '../pages/TurnkeyProjects';
import ExpansionJoint from '../pages/ExpansionJoint';
import CustomFabrication from '../pages/CustomFabrication';
import SSCornerGuards from '../pages/SSCornerGuards';
import SSPlanters from '../pages/SSPlanters';
import ResidentialRailing from '../pages/ResidentialRailing';
import SSCladding from '../pages/SSCladding';
import PVDDesignFurniture from '../pages/PVDDesignFurniture';
import MetalWallArt from '../pages/MetalWallArt';
import WaterJetSteelDesign from '../pages/WaterJetSteelDesign';
import PVDCoatedScreens from '../pages/PVDCoatedScreens';
import ExteriorSSCladding from '../pages/ExteriorSSCladding';
import ExteriorSSRailing from '../pages/ExteriorSSRailing';
import Facades from '../pages/Facades';
import Canopy from '../pages/Canopy';
import Pergolas from '../pages/Pergolas';
import SSSwings from '../pages/SSSwings';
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
        <Route path="/products/ss-benches" element={<SSBenches />} />
        <Route path="/products/ss-bus-shelter" element={<SSBusShelter />} />
        <Route path="/products/ss-dustbin" element={<SSDustbin />} />
        <Route path="/products/ss-bicycle-stand" element={<SSBicycleStand />} />
        <Route path="/products/ss-bollards" element={<SSBollard />} />
        <Route path="/products/railing-turnkey-project" element={<RailingTurnkeyProject />} />
        <Route path="/products/ss-design-steel-furniture" element={<SSDesignSteelFurniture />} />
        <Route path="/products/ss-safety-door-and-frames" element={<SSSafetyDoorAndFrames />} />
        <Route path="/products/ss-drywall-stone-cladding-clamp" element={<SSDrywallCladdingClamp />} />
        <Route path="/products/gratings" element={<Grating />} />
        <Route path="/products/turnkey-projects" element={<TurnkeyProjects />} />
        <Route path="/products/expansion-joint" element={<ExpansionJoint />} />
        <Route path="/products/custom-fabrication" element={<CustomFabrication />} />
        <Route path="/products/ss-corner-guard" element={<SSCornerGuards />} />
        <Route path="/products/ss-planters" element={<SSPlanters />} />
        <Route path="/products/residential-railing" element={<ResidentialRailing />} />
        <Route path="/products/ss-cladding" element={<SSCladding />} />
        <Route path="/products/pvd-design-furniture" element={<PVDDesignFurniture />} />
        <Route path="/products/metal-wall-art" element={<MetalWallArt />} />
        <Route path="/products/water-jet-steel-design" element={<WaterJetSteelDesign />} />
        <Route path="/products/pvd-coated-screens" element={<PVDCoatedScreens />} />
        <Route path="/products/exterior-ss-cladding" element={<ExteriorSSCladding />} />
      <Route path="/products/exterior-ss-railing" element={<ExteriorSSRailing />} />
      <Route path="/products/facades" element={<Facades />} />
      <Route path="/products/canopy" element={<Canopy />} />
      <Route path="/products/pergolas" element={<Pergolas />} />
      <Route path="/products/ss-swings" element={<SSSwings />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<ValueAddedServices />} />
      </Route>
    </Routes>
  );
}
