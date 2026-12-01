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
import ProcessImage from "../assets/images/vstyle/process.png";
import SolutionGlyphImage from "../assets/images/vstyle/solutions-glyph-view.png";
import SolutionLineChartImage from "../assets/images/vstyle/solutions-line-chart-view.png";
import SolutionSimilarityImage from "../assets/images/vstyle/solutions-similarity-view.png";
import SolutionMatrixImage from "../assets/images/vstyle/solutions-matrix-view.png";
import DataExplorationImage from "../assets/images/vstyle/data-exploration.png";
import TargetAudience1Image from "../assets/images/vstyle/target-audience-1.png";
import TargetAudience2Image from "../assets/images/vstyle/target-audience-2.png";
import Brainstorming1Image from "../assets/images/vstyle/brainstorming-1.png";
import Brainstorming2Image from "../assets/images/vstyle/brainstorming-2.png";
import Alternative1Image from "../assets/images/vstyle/alternative-1.png";
import Alternative2Image from "../assets/images/vstyle/alternative-2.png";
import Alternative3Image from "../assets/images/vstyle/alternative-3.png";
import Alternative4Image from "../assets/images/vstyle/alternative-4.png";
import IdeaSynthesisImage from "../assets/images/vstyle/idea-synthesis.png";
import Challenge1Image from "../assets/images/vstyle/challenge-information-structure.png";
import Challenge2Image from "../assets/images/vstyle/challenge-layout-1.png";
import Challenge3Image from "../assets/images/vstyle/challenge-layout-2.png";
import Challenge4Image from "../assets/images/vstyle/challenge-chord-chart.png";
import Trend1Video from "../assets/images/vstyle/trend-1.mp4";
import Trend2Video from "../assets/images/vstyle/trend-2.mp4";
import Trend3Video from "../assets/images/vstyle/trend-3.mp4";
import Trend4Video from "../assets/images/vstyle/trend-4.mp4";
import Trend5Video from "../assets/images/vstyle/trend-5.mp4";
import Similarity1Video from "../assets/images/vstyle/similarity-1.mp4";
import Similarity2Video from "../assets/images/vstyle/similarity-2.mp4";
import Combo1Video from "../assets/images/vstyle/combo-1.mp4";
import Combo2Video from "../assets/images/vstyle/combo-2.mp4";
import Combo3Video from "../assets/images/vstyle/combo-3.mp4";
import Combo4Video from "../assets/images/vstyle/combo-4.mp4";
import PrototypeImage from "../assets/images/vstyle/prototype.png";

const menuOptions = [
    { label: "Overview", value: "overview" },
    { label: "Research", value: "research" },
    { label: "Design", value: "design" },
    { label: "Evaluation", value: "evaluation" },
    { label: "Reflection", value: "reflection" },
    { label: "Fun Time!", value: "fun time" },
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

const trendVideos = [
    <VideoBlock
        source={Trend1Video}
        label="Interaction 1"
        value="By dragging the time bar, users can see the major style of cities of a certain period."
    />,
    <VideoBlock
        source={Trend2Video}
        label="Interaction 2"
        value="Clicking a city (human glyph), the line chart will show the changes of current attribute over years."
    />,
    <VideoBlock
        source={Trend3Video}
        label="Interaction 3"
        value="Using the dropdown menu, users can choose specific attribute and see the changes of the selected attribute over time."
    />,
    <VideoBlock
        source={Trend4Video}
        label="Interaction 4"
        value="Clicking another city will add another line to the line chart to represent this city, allowing comparisons."
    />,
    <VideoBlock
        source={Trend5Video}
        label="Interaction 5"
        value="Take the attribute “shirt”, for example, hovering over a certain point will show the percentage of how many people are wearing shirts in this city during this time period. It will also reveal the cities that have the maximum percentage and the minimum percentage."
    />,
];

const similarityVideos = [
    <VideoBlock
        source={Similarity1Video}
        label="Interaction 1"
        value="After clicking a city, the human glyph view will change. The opacity of the glyph correlates to how similar it is to the selected city. The higher the opacity is, the closer it is to the selected city. Clicking the city again will deselect it."
    />,
    <VideoBlock
        source={Similarity2Video}
        label="Interaction 2"
        value="Hovering over a city will show the details of this city, such as clothing category, clothing pattern, and major color."
    />,
];

const comboVideos = [
    <VideoBlock
        source={Combo1Video}
        label="Interaction 1"
        value="Similarly to the interactions of the line chart, clicking a city will show the matrix of this city. The color represents the most popular color of this combination, and the opacity represents the percentage people wearing something like this in this area."
    />,
    <VideoBlock
        source={Combo2Video}
        label="Interaction 2"
        value="Clicking another city to add another matrix. When two cities have a similar clothing combination, it will be highlighted when hovering over it."
    />,
    <VideoBlock
        source={Combo3Video}
        label="Interaction 3"
        value="Hovering over the square of the matrix will show the detailed explanation of this clothing combination."
    />,
    <VideoBlock
        source={Combo4Video}
        label="Interaction 4"
        value="Clicking a square of the matrix will reveal the example pictures."
    />,
];

function VStyle() {
    const [activeSection, setActiveSection] = useState("overview");

    return (
        <ProjectLayout
            title="V.STYLE"
            menuOptions={menuOptions}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
        >
            {({ overviewSentinelRef }) => (
                <>
                    <ProjectHero image={HeroImage} title="V.Style Hero Image" />
                    <div
                        ref={overviewSentinelRef}
                        className="overview-sentinel"
                    />
                    <ProjectSection title="OVERVIEW" id="overview">
                        <ProjectSubSection title="What is V.Style?">
                            <p>V.style is a website that helps users gain insights about various fashion styles across cities and time. The website accomplishes this by visualizing relevant information.</p>
                            <Carousel
                                items={solutionImages}
                            />
                        </ProjectSubSection>
                        <ProjectSubSection title="Info">
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <Dataset
                                        label="My Role"
                                        value={[
                                            "During the research phase, I explored our dataset to organize what we have in order to conduct several semi-structured interviews about user goals.",
                                            "During the design phase, I contributed multiple ideas, including one major suggestion that eventually became our finalized concept. I also visualized the idea and created glyphs of clothing and human subjects. I then revised the final design and developed it into an actionable website.",
                                            "Along the design phase, I conducted several usability testing sessions to acquire design implications to tackle some challenges. Based on the design implications, I iterated the design in order to find the best way to present V.style."
                                        ]}
                                    />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <Dataset
                                        label="Team Members"
                                        value={[
                                            "Yujia Wang, Joshua Yao, Yizhou Liu, Yuan Zhou"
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
                                            "Information Visualization",
                                            "Fashion",
                                            "Glyph Representation",
                                            "Website Application"
                                        ]}
                                    />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                        </ProjectSubSection>
                        <ProjectSubSection title="Process">
                            <ProjectImageContainer image={ProcessImage} title="V.Style Process" noRadius />
                        </ProjectSubSection>
                    </ProjectSection>
                    <ProjectSection title="RESEARCH" id="research">
                        <p>When beginning the project, our aim was to build an information visualization tool that could help people discover insights while remaining interesting. To identify a clear design direction, we interviewed several experts in relation to their experiences and opinions of fashion. Combined with our dataset, we eventually identified our target audience and established two user goals.</p>
                        <ProjectSubSection title="Data Exploration">
                            <p>Our dataset originates from a fashion research group based in Cornell University. It contains clothing attribute annotations for over 27000 images uploaded by people internationally. These attributes include:</p>
                            <ProjectImageContainer image={DataExplorationImage} title="V.Style Data Exploration" />
                        </ProjectSubSection>
                        <ProjectSubSection title="Target Audiences">
                            <p>Before going to the design phase, we felt it necessary to identify target users for V.style, as to create a more targeted design with helpful attributes. The target users we identified are the following:</p>
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <ProjectImageContainer image={TargetAudience1Image} title="V.Style Target Audience - Anthropologist" />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <ProjectImageContainer image={TargetAudience2Image} title="V.Style Target Audience - Fashion Enthusiast" />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                            <p>Since our target users include experts and laymen users, the design required easily understandable visualizations and in-depth domain knowledge.</p>
                        </ProjectSubSection>
                        <ProjectSubSection title="User Goals">
                            <p>Based on the understanding of our dataset and users, we established two outlined goals with several specific sub-goals that our design should help users achieve:</p>
                            <TextBlock
                                variant="medium emphasis"
                                value="Understanding how clothing styles change over time and vary around the world"
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Identifying trends over time"
                                value="Fashion changes quickly and constantly. Identifying those changes over time may help users understand how and why these changes occur."
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Identifying similarities and differences of cities"
                                value="Every culture has specific influences on the population, and this also applies to each city. How people are dressing in a city represents the location and the personality of the area as well."
                            />
                            <TextBlock
                                variant="medium emphasis"
                                value="Discovering inspirations for dressing up"
                            />
                            <TextBlock
                                variant="normal emphasis"
                                label="Identifying popular styles of clothing combinations"
                                value="Besides the culture exploration of our design, a more practical usage could be assisting users and inspiring how they match clothing styles."
                            />
                        </ProjectSubSection>
                    </ProjectSection>
                    <ProjectSection title="DESIGN" id="design">
                        <p>During the design phase, we encountered many challenges regarding how we can best present our data to users, while also reducing the learning curve. To overcome these challenges, we conducted multiple A/B testing sessions to balance the pros and cons.</p>
                        <ProjectSubSection title="Brainstorming">
                            <p>First, we conducted a brainstorming session and roughly sketched out our ideas. The principle of this session was the ideas must be based on user goals.</p>
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <ProjectImageContainer image={Brainstorming1Image} title="V.Style Brainstorming 1" />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <ProjectImageContainer image={Brainstorming2Image} title="V.Style Brainstorming 2" />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                            <p>After considering their feasibility and discarding some of them, we narrowed it down to four ideas. We then made a medium-fidelity design for each idea and delivered them to users for feedback.</p>
                        </ProjectSubSection>
                        <ProjectSubSection title="Design Alternatives">
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <TextBlock
                                        variant="normal emphasis"
                                        label="Chord Chart"
                                        value="This concept details clothing combinations in different cities across the world. The area between two elements represents the percentage of people wearing these two pieces of clothing simultaneously. Users can also check the images of people wearing the two pieces and, perhaps, find inspirations."
                                    />
                                    <ProsCons
                                        pro={[
                                            "Cool design",
                                            "Interesting function",
                                            "Useful"
                                        ]}
                                        con={[
                                            "Lack colors",
                                            "Difficult city navigation"
                                        ]}
                                    />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <ProjectImageContainer image={Alternative1Image} title="V.Style Alternative 1" />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <TextBlock
                                        variant="normal emphasis"
                                        label="Glyph-based View"
                                        value="This concept encoded data on human glyph to represent cities. Scrolling the time bar will show the change of the cities while clicking each glyph will show the details of this city. Furthermore, users may also drag elements to the human glyph to filter data, which creates an interesting filter interaction."
                                    />
                                    <ProsCons
                                        pro={[
                                            "Visually appealing",
                                            "Interesting to use",
                                            "Easy to understand"
                                        ]}
                                        con={[
                                            "Lack in-depth information"
                                        ]}
                                    />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <ProjectImageContainer image={Alternative2Image} title="V.Style Alternative 2" />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <TextBlock
                                        variant="normal emphasis"
                                        label="Spiral View"
                                        value="This concept focused on clothing color changes of a city over the course of a year, with each spiral representing a city. The spiral rotates around the circle like a clock as the gradient reveals how the major color has altered over the year."
                                    />
                                    <ProsCons
                                        pro={[
                                            "Expressive graphics",
                                            "Interesting representation"
                                        ]}
                                        con={[
                                            "Difficult to understand",
                                            "Visual cluster"
                                        ]}
                                    />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <ProjectImageContainer image={Alternative3Image} title="V.Style Alternative 3" />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <TextBlock
                                        variant="normal emphasis"
                                        label="Map-based View"
                                        value="This concept used cartography and charts to show how each attribute fluctuated in a city across the year."
                                    />
                                    <ProsCons
                                        pro={[
                                            "Easy to understand"
                                        ]}
                                        con={[
                                            "Too generic"
                                        ]}
                                    />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <ProjectImageContainer image={Alternative4Image} title="V.Style Alternative 4" />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                        </ProjectSubSection>
                        <ProjectSubSection title="Idea Synthesis">
                            <p>After organizing user feedback, we analyzed the pros and cons of each idea. Since each idea tackles different needs, we decided to extract the outstanding part of each idea and combine them, as to create a comprehensive visualization. Based on the user goals we established earlier, we selected human glyph, line chart, and chord chart as our core sections.</p>
                            <ProjectImageContainer image={IdeaSynthesisImage} title="V.Style Idea Synthesis" noRadius />
                        </ProjectSubSection>
                        <ProjectSubSection title="Challenge - Information Structure">
                            <p>Our final design concept contains three major sections: human glyph, line chart, and chord chart. However, each part corresponds to a user goal. It was not clear to us how we should decide their priorities.</p>
                            <TextBlock
                                variant="strong emphasis"
                                secondaryText="So..."
                                value="How we can balance the priorities of different sections?"
                            />
                            <p>One core principle of information visualization we learned is Schneiderman’s Mantra:</p>
                            <TextBlock
                                variant="quote"
                                value="Overview first, zoom and filter, then details-on-demand."
                            />
                            <p>It gave us another perspective to reconsider this problem - by thinking about user perception behavior instead of practical needs. Eventually, we established the following information structure.</p>
                            <ProjectImageContainer image={Challenge1Image} title="V.Style Challenge - Information Structure" />
                        </ProjectSubSection>
                        <ProjectSubSection title="Challenge - Layout">
                            <p>The layout of our design elements was a tough challenge. We had two positioning options: side-by-side or top-to-bottom. As we were aware of various pros and cons, we were faced with a difficult decision.</p>
                            <TwoColumnContainer>
                                <TwoColumnContainer.Left>
                                    <ProjectImageContainer image={Challenge2Image} title="V.Style Challenge - Horizontal Layout" />
                                </TwoColumnContainer.Left>
                                <TwoColumnContainer.Right>
                                    <ProjectImageContainer image={Challenge3Image} title="V.Style Challenge - Vertical Layout" />
                                </TwoColumnContainer.Right>
                            </TwoColumnContainer>
                            <p>Thus, we conducted an A/B testing session with eight participants. The results reveal that participants take longer to finish tasks in the side-by-side view at first, as they are not familiar to this style of layout. However, with a little bit more practice, participants felt more confident in the side-by-side view, and the result became similar or even better than the top-to-bottom view. Furthermore, participants’ feedback revealed a preference to the side-by-side view. This was due to the constant scrolling of the top-to-bottom layout that proved to be irritating and tedious. Thus, we decided to go with the side-by-side layout.</p>
                        </ProjectSubSection>
                        <ProjectSubSection title="Challenge - Chord Chart">
                            <p>During our A/B testing session, many participants mentioned issues they were having trouble understanding the chord chart, as it created a visual cluster for them. This ineffectiveness of the chord chart was not an issue we were expecting.</p>
                            <TextBlock
                                variant="strong emphasis"
                                secondaryText="So..."
                                value="Is there any other replacement to represent the percentage of clothing combinations?"
                            />
                            <p>After conducting some research, we found that matrix is a very powerful visualization for the comparison of two items. It caters to our use of combinations, while it was clear to understand. Therefore, we changed our chord chart to matrix and collected more feedback from several users. This revealed to be the right decision based on user feedback.</p>
                            <ProjectImageContainer image={Challenge4Image} title="V.Style Challenge - Chord Chart" />
                        </ProjectSubSection>
                        <ProjectSubSection title="Interaction Design">
                            <p>When designing an information visualization, the interactions are as important as the representations, as it should serve the users to achieve their goals. To make every interaction meaningful, we build off from the user goals that we identified earlier.</p>
                            <TextBlock
                                variant="medium emphasis"
                                value="Identifying the trends over time"
                            />
                            <Carousel items={trendVideos} />
                            <TextBlock
                                variant="medium emphasis"
                                value="Identifying the similarities and differences of cities"
                            />
                            <Carousel items={similarityVideos} />
                            <TextBlock
                                variant="medium emphasis"
                                value="Identifying popular styles of clothing combinations"
                            />
                            <Carousel items={comboVideos} />
                        </ProjectSubSection>
                        <ProjectSubSection title="Prototype">
                            <ProjectPrototype
                                image={PrototypeImage}
                                title="V.Style Prototype"
                                width="42.5rem"
                                buttonText="Try V.Style"
                                link="https://vstyle-infoviz.github.io/"
                            />
                        </ProjectSubSection>
                    </ProjectSection>
                    <ProjectSection title="EVALUATION" id="evaluation">
                        <p>Before delivering our final prototype to users for feedback we established several metrics to help us evaluate. We then invited several students who are interested in fashion to try out V.style. The results show that our design is very interesting and visually appealing. However, the learnability can still be improved.</p>
                        <ProjectSubSection title="Evaluation Metrics">
                            <p>Since information visualization system is different from traditional apps, our evaluation focus has been changed to the following aspects. They are:</p>
                            <MetricContainer>
                                <MetricCard
                                    label="Learnability"
                                    value="4.2"
                                    max="5.0"
                                />
                                <p className="metric-description">Our visualization is relatively new for most users. Thus, learnability has always been our big concern. We would like to know if users can get familiar with our tool very quickly. The results revealed that the learnability still need to be improved. Although we provided an instruction image in the very beginning, users still feel overwhelmed. We might implement a step-by-step storytelling instruction to tackle it.</p>
                                <MetricCard
                                    label="Efficiency"
                                    value="4.6"
                                    max="5.0"
                                />
                                <p className="metric-description">This project is goal-driven. Therefore, accomplishing tasks efficiently is an important metric to evaluate our design. The results revealed that users can quickly finish tasks after getting familiar with how it works.</p>
                                <MetricCard
                                    label="Insightfulness"
                                    value="4.6"
                                    max="5.0"
                                />
                                <div className="metric-description">
                                    <p>The ultimate purpose of information visualization is to discover insights. We hope users can discover some interesting findings. Here are some insights that our users found:</p>
                                    <TextBlock
                                        variant="finding"
                                        value="Everybody loves black and white shirts or T-shirts, no matter where they come from."
                                    />
                                    <TextBlock
                                        variant="finding"
                                        value="The famous fashionable cities like New York and Milan, they share the same styles."
                                    />
                                    <TextBlock
                                        variant="finding"
                                        value="Proximity has influences on fashion styles. More closer, more similar."
                                    />
                                </div>
                                <MetricCard
                                    label="Satisfaction"
                                    value="4.9"
                                    max="5.0"
                                />
                                <p className="metric-description">One of our primary goals for this project is to provide joy. We hope it’s also a fun tool to use since fashion is also an interesting topic. And it turned out EVERYBODY LOVES IT! They love these cute little human glyphs with different clothing. They are curious about fashion style in other cities. The positive feedback makes us feel happy.</p>
                            </MetricContainer>
                        </ProjectSubSection>
                    </ProjectSection>
                    <ProjectSection title="REFLECTION" id="reflection">
                        <p>This project is one of my favorite projects. I’m so proud of what we have accomplished. Information visualization was a new territory for us. An innovate way to present data means more efforts for users to learn. However, an appropriate visualization can help users discover in-depth findings, which is something that simple bar charts cannot achieve. To design an appropriate visualization, we have to be user-driven, focusing on their goals.</p>
                        <p>During the design phase, we have encountered so many tough challenges that we have to make a choice. Some of them are choices between achievable functions and visual effects, and some are choices among different ways to present data. There’s always a trade-off. What we can do is to balance these trade-offs and think about one question: are you just trying to make it visually amazing? or really trying to design for your users?</p>
                    </ProjectSection>
                    <ProjectSection title="FUN TIME!" id="fun time">
                        <FunTime />
                    </ProjectSection>
                    <Footer />
                </>
            )}
        </ProjectLayout>
    );
}

export default VStyle;