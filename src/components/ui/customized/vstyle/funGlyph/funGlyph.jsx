import "./funGlyph.css";

import FunGlyphPattern from "../funGlyphPattern/funGlyphPattern";

import MaleHeadSVG from "../../../../../assets/images/vstyle/glyph/male-head.svg?react";
import FemaleHeadSVG from "../../../../../assets/images/vstyle/glyph/female-head.svg?react";
import MaleLowerbodySVG from "../../../../../assets/images/vstyle/glyph/male-lowerbody.svg?react";
import FemaleLowerbodySVG from "../../../../../assets/images/vstyle/glyph/female-lowerbody.svg?react";

import TanktopSVG from "../../../../../assets/images/vstyle/glyph/tanktop.svg?react";
import TshirtSVG from "../../../../../assets/images/vstyle/glyph/tshirt.svg?react";
import ShirtSVG from "../../../../../assets/images/vstyle/glyph/shirt.svg?react";
import SweaterSVG from "../../../../../assets/images/vstyle/glyph/sweater.svg?react";
import SuitSVG from "../../../../../assets/images/vstyle/glyph/suit.svg?react";
import OuterwearSVG from "../../../../../assets/images/vstyle/glyph/outerwear.svg?react";
import DressSVG from "../../../../../assets/images/vstyle/glyph/dress.svg?react";

import FoldedSVG from "../../../../../assets/images/vstyle/glyph/folded.svg?react";
import RoundSVG from "../../../../../assets/images/vstyle/glyph/round.svg?react";
import VshapeSVG from "../../../../../assets/images/vstyle/glyph/vshape.svg?react";

import MaleHatSVG from "../../../../../assets/images/vstyle/glyph/male-hat.svg?react";
import FemaleHatSVG from "../../../../../assets/images/vstyle/glyph/female-hat.svg?react";
import MaleGlassesSVG from "../../../../../assets/images/vstyle/glyph/male-glasses.svg?react";
import FemaleGlassesSVG from "../../../../../assets/images/vstyle/glyph/female-glasses.svg?react";
import ScarfSVG from "../../../../../assets/images/vstyle/glyph/scarf.svg?react";
import NecktieSVG from "../../../../../assets/images/vstyle/glyph/necktie.svg?react";

const skinColorMap = {
    0: {
        part1: "#ddbe9a",
        part2: "#e2c9b5",
    },
    1: {
        part1: "#d3ab84",
        part2: "#dbb99a",
    },
    2: {
        part1: "#926b45",
        part2: "#a97c50",
    },
};

const clothingMap = {
    0: TanktopSVG,
    1: TshirtSVG,
    2: ShirtSVG,
    3: SweaterSVG,
    4: SuitSVG,
    5: OuterwearSVG,
    6: DressSVG,
};

const clothingPatternMap = {
    0: "none",
    1: "url(#graphicsPattern)",
    2: "url(#floralPattern)",
    3: "url(#plaidPattern)",
    4: "url(#spottedPattern)",
    5: "url(#stripedPattern)",
};

const necklineShapeMap = {
    0: FoldedSVG,
    1: RoundSVG,
    2: VshapeSVG,
};

const accessoryMap = {
    0: {
        male: MaleHatSVG,
        female: FemaleHatSVG,
    },
    1: {
        male: MaleGlassesSVG,
        female: FemaleGlassesSVG,
    },
    2: ScarfSVG,
    3: NecktieSVG,
};

const colorsLeft = {
    "Black": "#301015",
    "White": "#FCE5F6",
    "Pink": "#ED71AB",
    "Blue": "#2DB2EB",
    "Red": "#D42E00",
    "Cyan": "#00A384",
    "Green": "#81BA00",
    "Gray": "#58595B",
    "Yellow": "#FCDD00",
    "Brown": "#9B6A39",
    "Purple": "#8F74B4",
    "Orange": "#F56E14",
    "Colorful": "url(#colorful)"
};

const colorsRight = {
    "Black": "#303030",
    "White": "#FCF7FF",
    "Pink": "#ED88B7",
    "Blue": "#5BC0EB",
    "Red": "#E55934",
    "Cyan": "#00BD9D",
    "Green": "#9BC53D",
    "Gray": "#6D6E71",
    "Yellow": "#FCE74C",
    "Brown": "#9B7652",
    "Purple": "#9C89B8",
    "Orange": "#F58940",
    "Colorful": "url(#colorful)"
};

export default function FunGlyph({ filters }) {
    // handle gender
    const isMale = filters.gender === 0;

    const HeadSVG = isMale ? MaleHeadSVG : FemaleHeadSVG;
    const LowerbodySVG = isMale ? MaleLowerbodySVG : FemaleLowerbodySVG;

    // handle skin color
    const skinColors = skinColorMap[filters.skinColor];

    // handle clothing category
    const ClothingSVG = clothingMap[filters.clothingCategory];

    // handle clothing pattern
    const clothingPattern = clothingPatternMap[filters.clothingPattern];

    // handle neckline shape
    const NecklineShapeSVG = necklineShapeMap[filters.necklineShape];

    // handle clothing color
    const colorNames = Object.keys(colorsLeft);
    const selectedColor = colorNames[filters.clothingColor];

    const clothingColors = {
        left: colorsLeft[selectedColor],
        right: colorsRight[selectedColor],
    };

    return (
        <div
            className="fun-time-glyph"
            style={{
                "--part1-color": skinColors.part1,
                "--part2-color": skinColors.part2,
                "--clothing-left": clothingColors.left,
                "--clothing-right": clothingColors.right,
            }}
        >
            <FunGlyphPattern />
            
            {/* Head */}
            <div className="glyph-head">
                <HeadSVG />
            </div>

            {/* Clothing */}
            {ClothingSVG && (
                <div
                    className={`glyph-upperbody ${
                        filters.clothingCategory === 5 ? "glyph-upperbody-outerwear" : ""
                    }`}
                    style={{ "--clothing-fill": clothingPattern }}
                >
                    <ClothingSVG />
                </div>
            )}

            {/* Lowerbody */}
            {filters.clothingCategory !== 6 && (
                <div className="glyph-lowerbody">
                    <LowerbodySVG />
                </div>
            )}

            {/* Neckline Shape */}
            {NecklineShapeSVG && (
                <div className={`glyph-neckline glyph-neckline-${filters.necklineShape}`}>
                    <NecklineShapeSVG />
                </div>
            )}

            {/* Accessory */}
            {filters.accessory.map((index) => {
                const accessory = accessoryMap[index];

                if (!accessory) return null;

                const isGenderSpecific = typeof accessory === "object";
                const AccessorySVG = isGenderSpecific
                    ? (isMale ? accessory.male : accessory.female)
                    : accessory;

                return (
                    <div
                        key={index}
                        className={`glyph-accessory glyph-accessory-${index} ${
                            isGenderSpecific
                                ? (isMale ? "glyph-accessory-male" : "glyph-accessory-female")
                                : ""
                        }`}
                    >
                        <AccessorySVG />
                    </div>
                );
            })}
        </div>
    );
}