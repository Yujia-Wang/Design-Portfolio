import { useState } from "react";

import "./funTime.css";

import RandomSVG from "../../../../../assets/icons/shuffle.svg?react";

import FunFilter from "../funFilter/funFilter";
import FunGlyph from "../funGlyph/funGlyph";

import MaleSVG from "../../../../../assets/images/vstyle/fun/male.svg?react";
import FemaleSVG from "../../../../../assets/images/vstyle/fun/female.svg?react";

import TanktopSVG from "../../../../../assets/images/vstyle/fun/tanktop.svg?react";
import TshirtSVG from "../../../../../assets/images/vstyle/fun/tshirt.svg?react";
import ShirtSVG from "../../../../../assets/images/vstyle/fun/shirt.svg?react";
import SweaterSVG from "../../../../../assets/images/vstyle/fun/sweater.svg?react";
import SuitSVG from "../../../../../assets/images/vstyle/fun/suit.svg?react";
import OuterwearSVG from "../../../../../assets/images/vstyle/fun/outerwear.svg?react";
import DressSVG from "../../../../../assets/images/vstyle/fun/dress.svg?react";

import SolidSVG from "../../../../../assets/images/vstyle/fun/solid.svg?react";
import GraphicsSVG from "../../../../../assets/images/vstyle/fun/graphics.svg?react";
import FloralSVG from "../../../../../assets/images/vstyle/fun/floral.svg?react";
import PlaidSVG from "../../../../../assets/images/vstyle/fun/plaid.svg?react";
import SpottedSVG from "../../../../../assets/images/vstyle/fun/spotted.svg?react";
import StripedSVG from "../../../../../assets/images/vstyle/fun/striped.svg?react";

import FoldedSVG from "../../../../../assets/images/vstyle/fun/folded.svg?react";
import RoundSVG from "../../../../../assets/images/vstyle/fun/round.svg?react";
import VshapeSVG from "../../../../../assets/images/vstyle/fun/vshape.svg?react";

import HatSVG from "../../../../../assets/images/vstyle/fun/hat.svg?react";
import GlassesSVG from "../../../../../assets/images/vstyle/fun/glasses.svg?react";
import ScarfSVG from "../../../../../assets/images/vstyle/fun/scarf.svg?react";
import NecktieSVG from "../../../../../assets/images/vstyle/fun/necktie.svg?react";

import BackgroundSVG from "../../../../../assets/images/vstyle/fun/background.svg?react";

const genderFilter = [
    <MaleSVG className="fun-filter-icon" />,
    <FemaleSVG className="fun-filter-icon" />
];

const skinColorFilter = [
    "#E3BD95",
    "#DBA97E",
    "#99693E"
];

const clothingCategoryFilter = [
    <TanktopSVG className="fun-filter-icon" />,
    <TshirtSVG className="fun-filter-icon" />,
    <ShirtSVG className="fun-filter-icon" />,
    <SweaterSVG className="fun-filter-icon" />,
    <SuitSVG className="fun-filter-icon" />,
    <OuterwearSVG className="fun-filter-icon" />,
    <DressSVG className="fun-filter-icon" />
];

const clothingPatternFilter = [
    <SolidSVG className="fun-filter-icon" />,
    <GraphicsSVG className="fun-filter-icon" />,
    <FloralSVG className="fun-filter-icon" />,
    <PlaidSVG className="fun-filter-icon" />,
    <SpottedSVG className="fun-filter-icon" />,
    <StripedSVG className="fun-filter-icon" />
];

const necklineShapeFilter = [
    <FoldedSVG className="fun-filter-icon" />,
    <RoundSVG className="fun-filter-icon" />,
    <VshapeSVG className="fun-filter-icon" />
];

const accessoryFilter = [
    <HatSVG className="fun-filter-icon" />,
    <GlassesSVG className="fun-filter-icon" />,
    <ScarfSVG className="fun-filter-icon" />,
    <NecktieSVG className="fun-filter-icon" />
];

const clothingColorFilter = [
    "#350D15",
    "#FFE4F7",
    "#FF67AD",
    "#00B5F1",
    "#E70300",
    "#00A682",
    "#6FBC00",
    "#58595B",
    "#FFDC00",
    "#A4672E",
    "#9473B8",
    "#FF6300",
    "linear-gradient(180deg, #F00 0%, #FF8300 25%, #F2FF00 50%, #006FFF 75%, #FF00F7 100%)"
];

const defaultFilters = {
    gender: 0,
    skinColor: 0,
    clothingCategory: 4,
    clothingPattern: 2,
    necklineShape: 0,
    accessory: [0, 1],
    clothingColor: 0,
};

const getRandomIndex = (length) => Math.floor(Math.random() * length);

export default function FunTime() {
    const [filters, setFilters] = useState(defaultFilters);

    const updateFilter = (key, index) => {
        setFilters(prev => ({
            ...prev,
            [key]: index,
        }));
    };

    const toggleAccessory = (index) => {
        setFilters(prev => ({
            ...prev,
            accessory: prev.accessory.includes(index)
                ? prev.accessory.filter(item => item !== index)
                : [...prev.accessory, index],
        }));
    };

    const randomizeFilters = () => {
        setFilters({
            gender: getRandomIndex(genderFilter.length),
            skinColor: getRandomIndex(skinColorFilter.length),
            clothingCategory: getRandomIndex(clothingCategoryFilter.length),
            clothingPattern: getRandomIndex(clothingPatternFilter.length),
            necklineShape: getRandomIndex(necklineShapeFilter.length),
            accessory: accessoryFilter.reduce((selected, _, index) => {
                if (Math.random() < 0.5) {
                    selected.push(index);
                }
                return selected;
            }, []),
            clothingColor: getRandomIndex(clothingColorFilter.length),
        });
    };

    return (
        <div className="fun-time-container">
            <div className="fun-time-filter-container">
                <FunFilter
                    label="Gender"
                    variant="icon"
                    items={genderFilter}
                    activeIndex={filters.gender}
                    onChange={(index) => updateFilter("gender", index)}
                />
                <FunFilter
                    label="Skin Color"
                    variant="color"
                    items={skinColorFilter}
                    activeIndex={filters.skinColor}
                    onChange={(index) => updateFilter("skinColor", index)}
                />
                <FunFilter
                    label="Clothing Category"
                    variant="icon"
                    items={clothingCategoryFilter}
                    activeIndex={filters.clothingCategory}
                    onChange={(index) => updateFilter("clothingCategory", index)}
                />
                <FunFilter
                    label="Clothing Pattern"
                    variant="icon"
                    items={clothingPatternFilter}
                    activeIndex={filters.clothingPattern}
                    onChange={(index) => updateFilter("clothingPattern", index)}
                />
            </div>
            <div className="fun-time-display-container">
                <div className="fun-time-preview">
                    <BackgroundSVG className="fun-time-background" />
                    <FunGlyph filters={filters} />
                </div>
                <button
                    className="label fun-time-random-button"
                    onClick={randomizeFilters}
                >
                    <RandomSVG />
                    Random Outfit
                </button>
            </div>
            <div className="fun-time-filter-container">
                <FunFilter
                    label="Neckline Shape"
                    variant="icon"
                    items={necklineShapeFilter}
                    activeIndex={filters.necklineShape}
                    onChange={(index) => updateFilter("necklineShape", index)}
                />
                <FunFilter
                    label="Accessory"
                    variant="toggle"
                    items={accessoryFilter}
                    activeItems={filters.accessory}
                    onChange={toggleAccessory}
                />
                <FunFilter
                    label="Clothing Color"
                    variant="color"
                    items={clothingColorFilter}
                    activeIndex={filters.clothingColor}
                    onChange={(index) => updateFilter("clothingColor", index)}
                />
            </div>
        </div>
    );
}