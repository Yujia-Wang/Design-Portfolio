import { useState } from "react";

import ProjectLayout from "../components/layout/projectLayout/projectLayout";
import Footer from "../components/layout/Footer/footer";
import ProjectHero from "../components/layout/projectHero/projectHero";
import ProjectSection from "../components/layout/projectSection/projectSection";
import ProjectSubSection from "../components/layout/projectSubSection/projectSubSection";
import ProjectImageContainer from "../components/layout/projectImageContainer/projectImageContainer";
import ProjectPrototype from "../components/layout/projectPrototype/projectPrototype";
import TwoColumnContainer from "../components/layout/twoColumnContainer/twoColumnContainer";
import MetricContainer from "../components/layout/metricContainer/metricContainer";
import Carousel from "../components/ui/carousel/carousel";
import Dataset from "../components/ui/dataset/dataset";
import TextBlock from "../components/ui/textBlock/textBlock";
import ProsCons from "../components/ui/prosCons/prosCons";
import VideoBlock from "../components/ui/customized/vstyle/videoBlock/videoBlock";
import MetricCard from "../components/ui/metricCard/metricCard";
import FunTime from "../components/ui/customized/vstyle/funTime/funTime";

import HeroImage from "../assets/images/vstyle/hero.png";
import ProcessImage from "../assets/images/foodex/process.png";
import SolutionGlyphImage from "../assets/images/vstyle/solutions-glyph-view.png";
import SolutionLineChartImage from "../assets/images/vstyle/solutions-line-chart-view.png";
import SolutionSimilarityImage from "../assets/images/vstyle/solutions-similarity-view.png";
import SolutionMatrixImage from "../assets/images/vstyle/solutions-matrix-view.png";
import ProblemStoryboardImage from "../assets/images/foodex/problem-storyboard.png";

const menuOptions = [
    { label: "Overview", value: "overview" },
    { label: "Research", value: "research" },
    { label: "Design", value: "design" },
    { label: "Evaluation", value: "evaluation" },
    { label: "Reflection", value: "reflection" },
];

const solutionImages = [
    <ProjectImageContainer
        image={SolutionGlyphImage}
        title="V.Style Solution Glyph View"
    />,
    <ProjectImageContainer
        image={SolutionLineChartImage}
        title="V.Style Solution Line Chart View"
    />,
    <ProjectImageContainer
        image={SolutionSimilarityImage}
        title="V.Style Solution Similarity View"
    />,
    <ProjectImageContainer
        image={SolutionMatrixImage}
        title="V.Style Solution Matrix View"
    />,
];

function FoodEx() {
    const [activeSection, setActiveSection] = useState("overview");

    return (
        <ProjectLayout
            title="FoodEx"
            menuOptions={menuOptions}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
        >
            {({ overviewSentinelRef }) => (
                <>
                    <ProjectHero image={HeroImage} title="FoodEx Hero Image" />
                    <div
                        ref={overviewSentinelRef}
                        className="overview-sentinel"
                    />
                    <ProjectSection title="OVERVIEW" id="overview">
                        <ProjectSubSection title="Problem">
                            <p>Overseas Chinese students often live far from home and usually face a lot of pressure from college and studying. This can make finding nutritious meals every day a major problem. The obvious solution is to use food delivery services, which are quick and convenient. For overseas Chinese students, there are two main types of food delivery services they usually use, but they both come with some issues:</p>
                            <p>For traditional food delivery apps,</p>
                            <TextBlock
                                variant="medium emphasis"
                                value="The total cost can be quite high."
                            />
                            <TextBlock
                                variant="medium emphasis"
                                value="It can be hard for students to communicate with drivers regarding navigation."
                            />
                            <p>For the WeChat platform,</p>
                            <TextBlock
                                variant="medium emphasis"
                                value="It has a critical mass but the whole service is unprofessional."
                            />
                            <p>From the perspective of restaurants, they have expectations regarding food delivery services as well, including:</p>
                            <TextBlock
                                variant="medium emphasis"
                                value="It needs to improve sales."
                            />
                            <TextBlock
                                variant="medium emphasis"
                                value="It needs to facilitate communication with customers."
                            />
                            <TextBlock
                                variant="medium emphasis"
                                value="It needs to make the food delivery services more efficient."
                            />
                            <p>Thus, a design challenge emerged:</p>
                            <TextBlock
                                variant="strong emphasis"
                                value="How can the affordability and communication of food delivery services be improved while maintaining the profit of restaurants?"
                            />
                        </ProjectSubSection>
                        <ProjectSubSection title="Solution">
                            <p>FoodEx is a WeChat Mini Program designed to improve affordability and communication of food delivery services for overseas Chinese students whilst maintaining the profit of restaurants. The main features are:</p>
                            <Carousel
                                items={solutionImages}
                            />
                            <p>From the perspective of restaurants,</p>
                            <TextBlock
                                variant="normal emphasis"
                                label="Foodpool"
                                value="Social features facilitate sharing and advertising which improves sales."
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Pre-organized pick-up station and fixed time"
                                value="It can reduce communication efforts."
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="WeChat-based"
                                value="It’s more professional, provides a lot of potential customers, and easy to advertise."
                            />
                        </ProjectSubSection>
                        <ProjectSubSection title="Info">
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <Dataset
                                        label="My Role"
                                        value={[
                                            "During the research phase, I conducted several semi-structured interviews about the overall food delivery experiences of overseas Chinese students. I also conducted a comparative analysis to explore the pros and cons of different food delivery services. I created the personas as well.",
                                            "During the design phase, I actively contributed in the brainstorming session and created wireframes and high-fidelity user interfaces. I also revised the user flow and built an interactive prototype with InVision.",
                                            "I then conducted several usability testing sessions to acquire design implications. Based on design implications, I iterated the design to continue improving our solution."
                                        ]}
                                    />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <Dataset
                                        label="Team Members"
                                        value={[
                                            "Yujia Wang, Shengxi Wu, Yan Tan, Jiawei Zhang, Qixuan Huang"
                                        ]}
                                    />
                                    <Dataset
                                        label="Time Frame"
                                        value={[
                                            "Aug. 2018 — Dec. 2018"
                                        ]}
                                    />
                                    <Dataset
                                        label="Key Words"
                                        variant="tag"
                                        value={[
                                            "Foodpool",
                                            "Eco-friendly",
                                            "Centralized Pick-up",
                                            "WeChat Mini Program"
                                        ]}
                                    />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                        </ProjectSubSection>
                        <ProjectSubSection title="Process">
                            <ProjectImageContainer image={ProcessImage} title="FoodEx Process" noRadius />
                        </ProjectSubSection>
                    </ProjectSection>
                    <ProjectSection title="RESEARCH" id="research">
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "flex-start",
                                gap: "var(--spacing-24)",
                            }}
                        >
                            <p>We started our project by focusing on how overseas Chinese students eat every day, which we did for the following reasons:</p>
                            <TextBlock
                                variant="normal emphasis"
                                label="Lacking of independence"
                                value="Many Chinese students lack of life skills because most Chinese parents focus more on academic education when raising their children."
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Struggling with heavy academic activities"
                                value="Chinese students are more likely to spend time on studying due to traditional Chinese culture."
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Dealing with culture barrier"
                                value="Chinese students need to adapt to the new environment including food culture."
                            />
                            <p>Therefore, we conducted a survey to better understand how they overcome these difficulties.</p>
                        </div>
                        <ProjectSubSection title="Survey">
                            <p>We launched a survey with questions about their common dining options and opinions about them.</p>
                            <p>According to our survey results, a lot of students are tired of on-campus dining options and are seeking alternatives. A popular and convenient solution would be using a food delivery service. However, they complained that they’ve had negative experiences with these services including Uber Eats, which is why we believe there is a design opportunity and why we decided to focus on this area.</p>
                        </ProjectSubSection>
                        <ProjectSubSection title="Interview / Comparative Analysis">
                            <p>Since food delivery services are a common choice among overseas students, we wanted to investigate the popular food delivery solutions/services existing on the market, and their using experience. We conducted several semi-structured interviews with overseas students for comparative analysis:</p>
                            <p>After in-depth interviews with users, one one hand, they are complaining that food delivery apps like UberEats and Grubhub are usually more expensive and harder to communicate with drivers. On the other hand, although many of our users love the idea of using WeChat to order food, as an instant messenger, however, WeChat is not professional in many aspects of food delivery services, which could not provide the same level of user experience as other platforms.</p>
                            <p>To make our final solution more comprehensive, we also interviewed several restaurant owners to get some insights from their perspective. As a restaurant owner, they need to make sure that the service they provide has to be lucrative. In terms of food delivery services, they shared some expectations to it:</p>
                            <TextBlock
                                variant="normal emphasis"
                                label="Improving sales"
                                value="The sales need to cover the membership fee at least."
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Facilitating communication with customers"
                                value="Many conflicts are due to misunderstanding."
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Making the food delivery services more efficient"
                                value="One order one delivery seems not very efficient during the busiest hours."
                            />
                        </ProjectSubSection>
                        <ProjectSubSection title="Synthesis">
                            <p>After reviewing all the data we collected from the methods above, we summarized our users’ representative concerns about popular food delivery services.</p>
                        </ProjectSubSection>
                        <ProjectSubSection title="Persona">
                            <p>We created three personas that summarized typical features of users as design requirements to guide our design directions.</p>
                        </ProjectSubSection>
                        <ProjectSubSection title="Problem Storyboard">
                            <p>To better illustrate the problem, we created a storyboard that depicts the problem scenario when they use food delivery services.</p>
                            <ProjectImageContainer image={ProblemStoryboardImage} title="FoodEx Problem Storyboard" noRadius />
                        </ProjectSubSection>
                    </ProjectSection>
                    <Footer />
                </>
            )}
        </ProjectLayout>
    );
}

export default FoodEx;