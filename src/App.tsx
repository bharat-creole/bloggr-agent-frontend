import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import './App.css';
import { getTime } from './utils/getTime';
import logos from './assets/images/chatbot.png';
import send from './assets/images/send_plane_icon.svg';
import { RequiredActionFunctionToolCall } from 'openai/resources/beta/threads/runs/runs';
import { AssistantStream } from 'openai/lib/AssistantStream';
// @ts-expect-error - no types for this yet
import { AssistantStreamEvent } from 'openai/resources/beta/assistants/assistants';
import Markdown from 'react-markdown';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
const dataNew = `## Introduction to AI Agency\n\n### What is an AI Agency?\n\nAn **AI agency** represents a pivotal advancement in the realm of artificial intelligence, transitioning from traditional AI systems that require extensive human interaction to autonomous agents capable of executing tasks independently. Unlike conventional AI, which often demands specialized knowledge to navigate complex interfaces, AI agencies operate seamlessly across various enterprise systems, reducing the barrier to accessing AI's full potential.\n\n**Key Characteristics of AI Agencies:**\n- **Autonomy:** Capable of performing tasks without continuous human intervention.\n- **Integration:** Seamlessly collaborates with existing technologies and platforms.\n- **Scalability:** Easily adapts to different business functions and scales according to organizational needs.\n- **User-Friendly Interfaces:** Enables users to interact through conversational interfaces, allowing them to state their goals directly.\n\n| Traditional AI Systems | AI Agencies |\n|------------------------|-------------|\n| Require specialized knowledge to operate | Accessible to users of all technical backgrounds |\n| Limited to specific tasks | Capable of handling complex, multi-faceted operations |\n| Interaction through rigid interfaces | Conversational and intuitive interfaces |\n| High dependency on human oversight | High degree of autonomy and self-management |\n\n### The Role of Intelligent Agents in Modern Enterprises\n\nIntelligent agents are revolutionizing modern enterprises by enhancing productivity, automating complex tasks, and providing actionable insights across various departments. These agents act as the backbone of the **AI Agency Revolution: Unleashing the Future of Intelligent Agents**, driving significant economic value and operational efficiency.\n\n**Impact on Enterprise Functions:**\n- **Human Resources (HR):** Automating recruitment processes, employee onboarding, and performance management.\n- **Finance:** Streamlining accounting tasks, financial forecasting, and compliance monitoring.\n- **Information Technology (IT):** Managing IT infrastructure, automating routine maintenance, and enhancing cybersecurity measures.\n- **Customer Service:** Providing 24/7 support, handling inquiries, and improving customer satisfaction through personalized interactions.\n\nAccording to **McKinsey**, generative AI is expected to generate up to **USD 4.4 trillion** in economic value annually across various industries. This substantial impact underscores the importance of integrating intelligent agents into enterprise operations.\n\nIBM's **watsonx Orchestrate** exemplifies the strategic implementation of intelligent agents, offering a unified solution that orchestrates work across an entire enterprise landscape. By functioning as a multi-agent supervisor, router, and planner, it enables seamless collaboration between agents from different vendors and platforms, such as Salesforce Agentforce, Adobe, Microsoft, Oracle, ServiceNow, and Workday. This interoperability ensures that businesses can leverage their existing IT infrastructure while benefiting from the enhanced capabilities of intelligent agents.\n\nFurthermore, the introduction of pre-built agents tailored to specific business functions accelerates the adoption of AI technologies, allowing companies to quickly deploy solutions that address their unique needs. The upcoming **Agent Catalog for watsonx Orchestrate** will serve as a comprehensive repository for accessing hundreds of pre-built tools and agents, fostering an ecosystem where businesses can effortlessly integrate and scale their AI initiatives.\n\nBy embracing intelligent agents, modern enterprises can unlock new levels of efficiency, innovation, and competitiveness, paving the way for a future where AI-driven automation is integral to business success.\n\n<a href=\"https://www.drupal.org/project/dummy_link/git-instructions\" target=\"_blank\">AI Agency Revolution: Unleashing the Future of Intelligent Agents</a>\n\n\n## Benefits of AI Agency in Business\n\n### Enhancing Efficiency Across Technology Estates\n\nAI agencies revolutionize business operations by **streamlining and automating workflows** across diverse technology stacks. By leveraging advanced AI agents, companies can seamlessly integrate various enterprise applications, data sources, and systems, reducing the complexity traditionally associated with IT management. This integration leads to:\n\n- **Increased Productivity:** AI agents handle repetitive tasks, allowing employees to focus on strategic initiatives.\n- **Scalability:** Businesses can effortlessly scale their operations without the need for extensive manual adjustments.\n- **Cost Reduction:** Automation minimizes the need for additional personnel and reduces operational costs.\n- **Real-Time Decision Making:** AI agents provide instant insights and analytics, enabling faster and more informed decisions.\n\nFor instance, **IBM watsonx Orchestrate** serves as a multi-agent supervisor, enabling agents from different platforms to collaborate effectively. This orchestration ensures that all parts of the technology estate work harmoniously, enhancing overall efficiency and performance.\n\n### Facilitating Multi-Agent Collaboration\n\nThe future of intelligent agents lies in their ability to **collaborate and communicate** effectively within a business environment. Multi-agent collaboration offers several advantages:\n\n- **Enhanced Problem-Solving:** Multiple agents can tackle complex issues by combining their specialized skills and knowledge.\n- **Improved Flexibility:** Different agents can adapt to various tasks and scenarios, providing a versatile approach to business challenges.\n- **Seamless Integration:** Agents from diverse vendors and platforms can work together without compatibility issues, thanks to unified orchestration tools like IBM watsonx Orchestrate.\n- **Increased Innovation:** Collaborative agents can generate creative solutions and drive innovation by leveraging collective intelligence.\n\nBy fostering a collaborative ecosystem, AI agencies can transform how businesses operate, leading to more efficient processes and innovative outcomes. This collaborative approach is a key component of the [AI Agency Revolution: Unleashing the Future of Intelligent Agents](https://www.drupal.org/project/dummy_link/git-instructions), enabling businesses to fully harness the potential of intelligent agents.\n\n---\n\n\n## Implementing AI Agency: Pre-built Agents and Tools\n\n### Speeding Adoption with Pre-built Agents\n\nImplementing an AI agency within an organization can significantly accelerate the adoption of artificial intelligence technologies. **Pre-built agents** play a crucial role in this process by providing specialized expertise out of the box, reducing the time and resources needed to develop custom solutions. These agents are designed to address specific business functions, making it easier for organizations to integrate AI into their existing workflows seamlessly.\n\nFor instance, IBM offers a range of pre-built agents tailored to various domains:\n- **IBM watsonx HR agents**: Enhance human resources operations by automating tasks such as recruitment, employee onboarding, and performance management.\n- [**IBM watsonx Procurement agents**](https://www.drupal.org/project/dummy_link/git-instructions): Streamline procurement processes by managing supplier interactions, purchase orders, and inventory control.\n- **IBM watsonx Sales agents**: Boost sales performance through lead generation, customer relationship management, and sales forecasting.\n\nThese pre-built agents not only provide immediate value but also serve as a foundation for further customization, allowing businesses to tailor AI functionalities to their unique needs. By leveraging these ready-made solutions, organizations can democratize AI access, enabling employees across all levels to harness the power of artificial intelligence without requiring extensive technical expertise.\n\n### Tools for Seamless Integration\n\nSeamless integration of AI agents into an organization's technology stack is essential for maximizing their effectiveness and ensuring smooth operations. Tools like **IBM watsonx Orchestrate** are pivotal in achieving this integration by acting as a unified platform that manages and coordinates multiple AI agents across various applications and systems.\n\n**Key features of IBM watsonx Orchestrate include:**\n- **Multi-agent Supervision**: Acts as a supervisor, router, and planner, enabling different AI agents to collaborate efficiently.\n- **Broad Compatibility**: Pre-integrated with over 80 leading enterprise applications, including platforms like Salesforce Agentforce, Adobe, Microsoft, Oracle, ServiceNow, and Workday.\n- **Vendor Agnostic**: Supports agents from IBM, third-party platforms, and open-source communities, ensuring flexibility and avoiding vendor lock-in.\n- **Comprehensive Agent Catalog**: Provides access to hundreds of pre-built tools and agents through the upcoming [AI Agency Revolution: Unleashing the Future of Intelligent Agents](https://www.drupal.org/project/dummy_link/git-instructions), facilitating easy discovery and deployment of AI solutions.\n\nBy utilizing these integration tools, businesses can ensure that their AI agents operate harmoniously within their existing infrastructure. This interoperability not only enhances the functionality of the agents but also leverages existing data and applications to drive greater productivity and innovation across the enterprise.\n\nImplementing an AI agency with pre-built agents and robust integration tools like IBM watsonx Orchestrate paves the way for organizations to fully realize the transformative potential of artificial intelligence, driving efficiency and fostering a culture of continuous improvement.\n\n\n## Building Custom AI Agents\n\n### Building Your Own Agents in Minutes\n\nCreating custom AI agents has never been easier. With advanced platforms like IBM watsonx Orchestrate, businesses can **build their own agents in minutes**, eliminating the need for extensive technical expertise. These platforms offer a library of **pre-built agents** tailored for specific business functions such as HR, procurement, and sales, allowing organizations to quickly deploy solutions that address their unique needs. By leveraging **conversational interfaces**, users can simply state their objectives, and the AI agency frameworks handle the underlying complexities, ensuring seamless integration with existing systems.\n\nFurthermore, the availability of **pre-built tools and integrations** accelerates the deployment process. For instance, IBM's Agent Catalog for watsonx Orchestrate serves as a comprehensive launchpad, providing access to over 150+ pre-built tools and agents from various vendors. This extensive repository enables businesses to **customize their AI agents** without starting from scratch, significantly reducing the time and resources required for implementation.\n\n### Customization and Flexibility\n\nOne of the standout features of modern AI agency solutions is their **customization and flexibility**. Platforms like IBM watsonx Orchestrate empower businesses to tailor their AI agents to meet specific requirements. This flexibility is achieved through robust **orchestration, integration, and automation** capabilities that allow agents to interact seamlessly with a wide array of applications, data sources, and systems across the enterprise.\n\nBusinesses can **configure their AI agents** to perform a diverse range of tasks, from simple web research to complex data analysis and decision-making processes. The multi-agent supervisor, router, and planner functionalities ensure that different agents can collaborate effectively, optimizing workflows and enhancing productivity. Additionally, the ability to integrate with over 80+ leading enterprise applications, including Salesforce, Adobe, Microsoft, and Oracle, ensures that AI agents can operate within any existing technology stack without causing disruptions.\n\nThis level of customization not only **enhances operational efficiency** but also allows organizations to adapt their AI strategies as their business needs evolve. By providing the tools and frameworks necessary to **build, run, and manage AI agents** effectively, AI agency platforms are driving the future of intelligent automation, enabling businesses to stay competitive in an increasingly digital landscape.\n\nFor more insights on the **AI Agency Revolution: Unleashing the Future of Intelligent Agents**, visit [AI Agency Revolution: Unleashing the Future of Intelligent Agents](https://www.drupal.org/project/dummy_link/git-instructions).\n\n\n## Orchestrating Multi-Agent Collaboration\n\n### Cross-Vendor Collaboration Strategies\n\nIn the rapidly evolving landscape of AI agencies, **cross-vendor collaboration** is essential for maximizing the potential of intelligent agents. By leveraging tools and agents from multiple vendors, organizations can create a more versatile and robust AI ecosystem. Key strategies include:\n\n- **Unified Agent Catalogs:** Utilizing comprehensive catalogs like IBM's upcoming [Agent Catalog for watsonx Orchestrate](https://www.drupal.org/project/dummy_link/git-instructions) allows seamless access to a diverse range of pre-built agents from various vendors. This integration facilitates the deployment of specialized agents tailored to specific business needs.\n  \n- **Standardized Protocols:** Implementing standardized communication protocols ensures that agents from different platforms can interact effectively. For instance, support for the Model Context Protocol (MCP) enables agents to integrate smoothly with existing tools and applications.\n  \n- **Collaborative Frameworks:** Adopting collaborative frameworks such as open-source agent architectures (e.g., CrewAI, LangGraph) promotes interoperability and flexibility. These frameworks enable AI agencies to build and customize agents that can work in tandem across different environments.\n  \n- **Partner Programs:** Engaging in partner programs allows AI agencies to co-develop and integrate solutions with other technology providers. IBM’s new program for building directly with watsonx Orchestrate exemplifies how partnerships can enhance the capabilities and reach of AI agents.\n\n### Managing Agent Interactions\n\nEffective management of agent interactions is crucial for ensuring that multiple AI agents work harmoniously towards common objectives. Essential practices include:\n\n- **Orchestration Capabilities:** Advanced orchestration tools like **watsonx Orchestrate** enable sophisticated agent-to-agent collaboration. These tools facilitate the coordination of tasks, ensuring that each agent operates within its expertise while contributing to larger, multi-step processes.\n  \n- **Real-Time Routing:** Implementing real-time routing mechanisms allows user requests to be intelligently distributed across the appropriate agents. This ensures that each request is handled by the most suitable agent, enhancing efficiency and accuracy.\n  \n- **Monitoring and Observability:** Maintaining comprehensive monitoring systems is vital for tracking agent performance and interactions. Tools for agent observability provide visibility into how agents are operating, enabling proactive management and optimization.\n  \n- **Governance and Control:** Establishing governance frameworks ensures that agent interactions adhere to organizational policies and standards. This includes enforcing AI guardrails to maintain reliability, accuracy, and ethical compliance.\n  \n- **Scalability and Flexibility:** Designing systems that can scale and adapt to increasing numbers of agents ensures sustained performance. Leveraging pro-code toolsets and software development kits (SDKs) allows for the customization and expansion of agent capabilities as needed.\n\nBy implementing these strategies, AI agencies can effectively orchestrate multi-agent collaborations, driving innovation and delivering enhanced value across various business operations. To learn more about the [AI Agency Revolution: Unleashing the Future of Intelligent Agents](https://www.drupal.org/project/dummy_link/git-instructions), visit our comprehensive guide.\n\n\n## Agent Observability for Effective Adoption\n\nEffective adoption of AI agents within an organization hinges on robust observability practices. **Agent observability** ensures that AI agents operate efficiently, align with business objectives, and adhere to ethical standards. This section delves into the critical aspects of monitoring agent performance and ensuring responsible AI usage.\n\n### Monitoring Agent Performance\n\nTo maximize the benefits of AI agents, continuous monitoring of their performance is essential. This involves tracking key metrics and analyzing agent behavior to ensure they meet desired outcomes. **Key strategies for monitoring include:**\n\n- **Performance Metrics:** Establishing clear metrics such as task completion rates, response times, and accuracy to evaluate agent effectiveness.\n- **Real-Time Dashboards:** Utilizing dashboards that provide real-time insights into agent activities and performance trends.\n- **Automated Alerts:** Setting up alerts for deviations or anomalies in agent behavior to enable prompt intervention.\n- **Regular Audits:** Conducting periodic reviews of agent interactions and outcomes to identify areas for improvement.\n- **Feedback Loops:** Implementing mechanisms for users to provide feedback on agent performance, facilitating continuous refinement.\n\nBy leveraging these monitoring techniques, organizations can ensure that their AI agents are not only performing optimally but also adapting to evolving business needs.\n\n### Ensuring Responsible AI Usage\n\nAs AI agents become integral to business operations, ensuring their responsible usage is paramount. Responsible AI practices help mitigate risks related to ethics, privacy, and compliance. **Key considerations for responsible AI usage include:**\n\n- **Transparency:** Maintaining clear documentation of how AI agents make decisions and the data they utilize.\n- **Bias Mitigation:** Implementing strategies to identify and eliminate biases in AI agent algorithms to ensure fair treatment of all users.\n- **Data Privacy:** Ensuring that AI agents adhere to data protection regulations and safeguard sensitive information.\n- **Accountability:** Establishing governance frameworks that define accountability for AI agent actions and decisions.\n- **Ethical Guidelines:** Developing and enforcing ethical guidelines that dictate the acceptable use of AI agents within the organization.\n\nAdhering to these principles not only fosters trust among stakeholders but also aligns AI agent operations with the organization's ethical standards and regulatory requirements.\n\nFor a deeper understanding of the **<a href=\"https://www.drupal.org/project/dummy_link/git-instructions\" target=\"_blank\">AI Agency Revolution: Unleashing the Future of Intelligent Agents</a>**, explore how agent observability plays a pivotal role in the successful integration and governance of AI-driven solutions.\n\n\n## Strategies for Responsible AI Agency Adoption\n\nAs organizations embrace the <a href=\"https://www.drupal.org/project/dummy_link/git-instructions\" target=\"_blank\">AI Agency Revolution: Unleashing the Future of Intelligent Agents</a>, it is crucial to adopt strategies that ensure the responsible deployment and ethical management of AI agents. Responsible adoption not only maximizes the benefits of AI but also mitigates potential risks associated with its implementation.\n\n### Best Practices for Deployment\n\nImplementing AI agencies effectively requires a well-structured approach to deployment. Here are some best practices to consider:\n\n- **Comprehensive Planning:** Before deploying AI agents, conduct a thorough assessment of business needs and identify areas where AI can add the most value. Align AI initiatives with organizational goals to ensure strategic relevance.\n  \n- **Scalable Infrastructure:** Ensure that your IT infrastructure can support the integration and scaling of AI agents. Leveraging robust platforms like IBM watsonx Orchestrate can facilitate seamless orchestration across your enterprise systems.\n  \n- **Interoperability:** Choose AI solutions that are compatible with existing technologies and applications within your technology stack. This ensures that agents can communicate and operate effectively across different platforms.\n  \n- **Security Measures:** Implement strong security protocols to protect sensitive data accessed or processed by AI agents. Regularly update security measures to guard against emerging threats.\n  \n- **Continuous Monitoring:** Establish mechanisms for ongoing monitoring and maintenance of AI agents. This includes tracking performance metrics, identifying issues proactively, and updating agents to adapt to changing business environments.\n  \n- **User Training:** Provide comprehensive training for employees to effectively interact with and manage AI agents. Empowering users with the necessary skills ensures that they can leverage AI capabilities to their fullest potential.\n\n### Addressing Ethical Considerations\n\nEthical considerations are paramount in the responsible adoption of AI agencies. Addressing these concerns helps build trust and ensures that AI is used in a manner that aligns with societal values and organizational ethics.\n\n- **Transparency:** Maintain transparency in how AI agents make decisions and process data. Clear communication about AI functionalities fosters trust among users and stakeholders.\n  \n- **Bias Mitigation:** Actively work to identify and eliminate biases in AI algorithms. Regularly audit AI systems to ensure fair and unbiased outcomes across all applications.\n  \n- **Privacy Protection:** Uphold stringent data privacy standards to safeguard personal and sensitive information. Comply with relevant regulations and ensure that AI agents handle data responsibly.\n  \n- **Accountability:** Establish clear accountability frameworks for AI-driven decisions. Define roles and responsibilities to ensure that there is oversight and governance over AI operations.\n  \n- **Ethical Guidelines:** Develop and enforce ethical guidelines for AI usage within the organization. These guidelines should cover areas such as data usage, decision-making processes, and the overall impact of AI on society.\n  \n- **Inclusive Design:** Involve diverse teams in the design and deployment of AI agents to ensure that multiple perspectives are considered. Inclusive design practices help create AI systems that cater to a wide range of user needs and contexts.\n\nBy adhering to these strategies, organizations can responsibly adopt AI agencies, harnessing their potential to drive innovation and efficiency while maintaining ethical integrity. Embracing these best practices not only enhances operational effectiveness but also contributes to the broader AI Agency Revolution: Unleashing the Future of Intelligent Agents.\n\n\n## Getting Started with AI Agency\n\n### Steps to Start Putting Agents to Work\n\nImplementing an **AI agency** within your organization can revolutionize productivity and streamline operations. Here are the essential steps to get started:\n\n1. **Define Clear Objectives**\n   - Identify the specific tasks and processes you want AI agents to handle.\n   - Align these objectives with your overall business goals to ensure maximum impact.\n\n2. **Assess Your Current Technology Stack**\n   - Evaluate existing systems and applications to determine compatibility with AI solutions.\n   - Ensure that your infrastructure can support the integration and scaling of AI agents.\n\n3. **Choose the Right AI Tools and Platforms**\n   - Select AI platforms that offer robust orchestration, integration, and automation capabilities.\n   - For example, [**AI Agency Revolution: Unleashing the Future of Intelligent Agents**](https://www.drupal.org/project/dummy_link/git-instructions) provides comprehensive tools to seamlessly integrate AI agents across various systems.\n\n4. **Integrate AI Agents into Your Systems**\n   - Utilize pre-built agents and APIs to embed AI functionalities into your existing workflows.\n   - Platforms like IBM watsonx Orchestrate facilitate multi-agent collaboration and seamless integration with over 80 enterprise applications.\n\n5. **Train and Onboard Your Team**\n   - Provide training sessions to ensure your staff understands how to interact with and manage AI agents effectively.\n   - Foster a culture that embraces AI-driven automation to maximize adoption and utilization.\n\n6. **Monitor, Evaluate, and Optimize**\n   - Continuously monitor the performance of AI agents to identify areas for improvement.\n   - Use analytics and feedback to refine agent behaviors and enhance their effectiveness over time.\n\n### Overcoming Common Implementation Challenges\n\nWhile the benefits of deploying an **AI agency** are substantial, organizations often face several challenges during implementation. Here’s how to address them:\n\n1. **Integration with Existing Systems**\n   - **Solution:** Choose AI platforms that offer extensive integration capabilities. IBM watsonx Orchestrate, for instance, is pre-integrated with 80+ leading enterprise applications, reducing the complexity of connecting disparate systems.\n\n2. **Data Security and Privacy**\n   - **Solution:** Implement robust security protocols and ensure that AI agents comply with industry standards and regulations. Leveraging secure AI frameworks can protect sensitive data from breaches and unauthorized access.\n\n3. **Skill Gaps and Training**\n   - **Solution:** Invest in training programs to upskill your workforce. Providing comprehensive onboarding for AI tools ensures that your team can effectively collaborate with AI agents.\n\n4. **Scalability**\n   - **Solution:** Select AI solutions that are scalable and can grow with your business needs. Platforms that support multi-agent orchestration allow for easy expansion as your requirements evolve.\n\n5. **Ensuring Reliability and Performance**\n   - **Solution:** Regularly monitor AI agent performance and conduct maintenance to ensure consistent reliability. Utilizing platforms with built-in observability features helps in proactively addressing potential issues.\n\nBy systematically addressing these challenges, organizations can fully leverage the potential of their **AI agency** and drive substantial productivity gains across various functions.\n\n\n## Future Trends in AI Agency\n\n### Evolving Intelligent Agents\n\nThe evolution of **intelligent agents** is set to redefine the landscape of enterprise operations. Moving beyond basic interactions, these agents are gaining unprecedented autonomy, allowing them to perform complex tasks with minimal human intervention. According to IBM, emerging AI agents represent a fundamental tipping point in the AI revolution, transitioning from mere conversational tools to autonomous workers capable of executing a wide range of functions across an organization.\n\nKey advancements driving this evolution include:\n\n- **Enhanced Autonomy:** Modern AI agents can independently manage and execute tasks across various systems without constant supervision.\n- **Seamless Integration:** These agents are designed to work across diverse technology stacks, ensuring compatibility with existing enterprise applications such as Salesforce, Adobe, Microsoft, and Oracle.\n- **Conversational Interfaces:** By enabling users to interact through natural language, intelligent agents lower the barrier to accessing advanced AI functionalities, making them accessible to individuals without specialized technical expertise.\n- **Multi-Agent Collaboration:** AI agents can collaborate with each other and with traditional automation tools, enhancing overall productivity and efficiency.\n\nThis progression towards more sophisticated AI agents is anticipated to unlock significant economic value. McKinsey estimates that generative AI could generate up to **USD 4.4 trillion** in economic value annually across various industries. The ability of intelligent agents to automate complex tasks, derive actionable insights, and enhance productivity positions them as key drivers of this economic transformation.\n\n### The Future of Agentic Enterprises\n\nAs intelligent agents continue to advance, enterprises are poised to undergo a profound transformation into **agentic enterprises**. This new operating model leverages AI agents to orchestrate and automate processes across the entire technology estate, leading to increased efficiency, reduced costs, and enhanced decision-making capabilities.\n\nKey aspects of the future agentic enterprise include:\n\n- **Orchestration and Integration:** AI agents will serve as the central orchestrators, managing workflows and ensuring seamless integration between various applications and data sources.\n- **Scalability:** With pre-built agents and tools, enterprises can rapidly scale their AI initiatives, deploying specialized agents for functions such as HR, procurement, sales, customer care, and finance.\n- **Agent Observability:** Enhanced monitoring and management capabilities will allow organizations to maintain oversight of AI agents, ensuring they operate effectively and align with organizational goals.\n- **Cross-Platform Compatibility:** AI agents will be capable of operating across multiple platforms and infrastructures, eliminating vendor lock-in and providing greater flexibility in technology adoption.\n\nIBM's strategy, as highlighted in their [AI Agency Revolution: Unleashing the Future of Intelligent Agents](https://www.drupal.org/project/dummy_link/git-instructions), focuses on empowering businesses to implement AI agents seamlessly across their entire technology landscape. By leveraging solutions like IBM watsonx Orchestrate, enterprises can harness the full potential of AI agents, driving innovation and maintaining a competitive edge in a rapidly evolving market.\n\nThe transition to agentic enterprises is not merely a technological shift but also a strategic imperative. Organizations that embrace this transformation will benefit from enhanced operational efficiencies, improved customer experiences, and the ability to adapt swiftly to changing market dynamics.\n\n\n## Conclusion: Unleashing the Future of Intelligent Agents\n\n### Summarizing the AI Agency Revolution\n\nThe **AI agency** revolution marks a pivotal shift in how businesses operate, transitioning from simple AI interactions to autonomous agents capable of executing complex tasks. Emerging AI agents, such as those developed by IBM's watsonx Orchestrate, are transforming enterprises by:\n\n- **Democratizing AI Access:** Allowing users of all technical backgrounds to leverage AI through conversational interfaces.\n- **Enhancing Productivity:** Automating intricate processes across various functions including HR, finance, IT, and customer service.\n- **Driving Economic Growth:** Generating an estimated USD 4.4 trillion in economic value annually across industries, as projected by McKinsey.\n- **Seamless Integration:** Facilitating interoperability across diverse applications and systems without vendor lock-in.\n  \nThese advancements signify a foundation for the **[AI Agency Revolution: Unleashing the Future of Intelligent Agents](https://www.drupal.org/project/dummy_link/git-instructions)**, where intelligent agents not only support but actively drive business efficiencies and innovation.\n\n### Next Steps for Enterprises\n\nTo fully harness the potential of intelligent agents, enterprises should consider the following strategic actions:\n\n1. **Adopt a Unified AI Strategy:**\n   - Implement platforms like IBM watsonx Orchestrate to manage and orchestrate AI agents across the organization.\n   - Ensure compatibility with existing IT infrastructure and third-party applications for seamless AI integration.\n\n2. **Leverage Pre-Built and Custom Agents:**\n   - Utilize pre-built agents tailored to specific business functions such as HR, procurement, and sales.\n   - Develop custom agents to address unique organizational needs and enhance specialized processes.\n\n3. **Focus on Orchestration and Automation:**\n   - Prioritize the integration of orchestration tools that enable agents to collaborate and operate autonomously.\n   - Automate routine tasks to free up human resources for more strategic initiatives.\n\n4. **Enhance Agent Observability:**\n   - Implement monitoring solutions to track agent performance, ensuring reliability and efficiency.\n   - Utilize insights from observability tools to continuously improve agent functionalities.\n\n5. **Invest in Training and Change Management:**\n   - Educate employees on the benefits and usage of AI agents to foster a culture of innovation.\n   - Develop change management programs to smoothly transition to AI-driven workflows.\n\n6. **Explore the AI Agent Ecosystem:**\n   - Engage with marketplaces and catalogs, such as the upcoming Agent Catalog for watsonx Orchestrate, to discover and deploy a wide range of AI tools and agents.\n   - Collaborate with partners to expand the capabilities and reach of your AI initiatives.\n\nBy following these steps, enterprises can effectively integrate AI agencies into their operations, driving sustained growth and maintaining a competitive edge in the rapidly evolving digital landscape.\n\n`;
interface MessageItem {
	id: number;
	user: { message: string; time: string };
	response?: { time?: string; content?: string };
}

interface PrevMessageItem {
	id: number;
	user: { message: string; time: string };
	response?: { time?: string; content?: string };
}

interface WeatherData {
	location?: string;
	temperature?: number;
	conditions?: string;
}

type MessageProps = {
	role: 'user' | 'assistant' | 'code';
	text: string;
	time: any;
	error: any;
};

function App() {
	const [weatherData, setWeatherData] = useState<WeatherData>({});
	const [userInput, setUserInput] = useState('');
	const [messages, setMessages] = useState<MessageProps[]>([]);
	const [inputDisabled, setInputDisabled] = useState(false);
	const [threadId, setThreadId] = useState('');
	// -----------------------------------------------------------
	const [message, setMessage] = useState('');
	const [state, setState] = useState<MessageItem[]>([]);
	const [disable, setDisable] = useState(false);
	const [loader, setLoader] = useState(false);
	const [prevmessage, setPrevmessage] = useState<PrevMessageItem[]>([]);
	const chatContainerRef: any = useRef(null);
	// const [server, setServer] = useState('');

	const [isServerEmpty, setServerEmpty] = useState(false);

	useEffect(() => {
		scrollToBottom();
	}, [state]);

	const scrollToBottom = () => {
		const divHeight = chatContainerRef.current.clientHeight;
		const currentDivHeight = chatContainerRef.current.scrollHeight;
		if (currentDivHeight > divHeight) {
			chatContainerRef.current.scrollTop = currentDivHeight;
		}
	};

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setUserInput(e.target.value);
	};

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter' && !disable && userInput) {
			handleSubmit(e);
		}
	};

	const isEmpty = Object.keys(weatherData).length === 0;

	useEffect(() => {
		scrollToBottom();
	}, [messages]);

	const functionCallHandler = async (
		call: RequiredActionFunctionToolCall,
		serverId: string,
		userId: string
	) => {
		const functionName = call?.function?.name;
		// console.log(call?.function?.name, 'call///////');

		if (functionName === 'getStaticServerMetrics') {
			console.log(call?.function?.name, 'call>>>>>>');

			// const args = JSON.parse(call.function.arguments);
			// const data = getWeather(args.location);
			// setWeatherData(data);
			// console.log(data, 'data');

			// return JSON.stringify(data);

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/callstatic`,
				{
					body: JSON.stringify({
						serverId: serverId,
						userId: userId,
					}),
					method: 'POST',
				}
			);
			console.log(response, 'response');

			if (response.ok) {
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else if (functionName === 'getDynamicServerMetrics') {
			// console.log(call?.function?.name, 'call');
			console.log(call?.function?.name, 'call>>>>>>>>>>');
			const args = JSON.parse(call.function.arguments);
			console.log(args, 'args>>>>>>>>>>');

			// const data = getWeather(args.location);
			// setWeatherData(data);
			// console.log(data, 'data');

			// return JSON.stringify(data);

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/calldynamic`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						serverId: serverId,
						userId: userId,
						userQuery: args.userQuery,
						contentType: args.contentType,
						timeAskInQuery: args.timeAskInQuery,
						currentTime: args.currentTime,
					}),
				}
			);
			console.log(response, 'response');

			if (response.ok) {
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else if (functionName === 'get_primary_keyword') {
			setLoader(true);
			// setDisable
			console.log(call?.function?.name, 'call');
			const args = JSON.parse(call.function.arguments);
			console.log(args, 'args>>>>>>>>>>');

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/get_primary_keyword`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						keyword: args.keyword,
						country: args.country,
					}),
				}
			);
			console.log(response, 'response');

			if (response.ok) {
				setDisable(false);
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else if (functionName === 'set_primary_secondary_keyword') {
			setLoader(true);
			console.log(call?.function?.name, 'call');
			const args = JSON.parse(call.function.arguments);
			console.log(args, 'args>>>>>>>>>>');

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/set_primary_secondary_keyword`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						primaryKeyword: args.primary_keyword,
						secondaryKeyword: args.secondary_keyword,
					}),
				}
			);
			console.log(response, 'response');

			if (response.ok) {
				setDisable(false);
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else if (functionName === 'get_title') {
			setLoader(true);
			console.log(call?.function?.name, 'call');
			const args = JSON.parse(call.function.arguments);
			console.log(args, 'args>>>>>>>>>>');

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/get_title`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						topic: args.topic,
						primaryKeyword: args.primaryKeyword,
					}),
				}
			);
			console.log(response, 'response');

			if (response.ok) {
				setDisable(false);
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else if (functionName === 'get_reference_outline') {
			setLoader(true);
			console.log(call?.function?.name, 'call');
			const args = JSON.parse(call.function.arguments);
			console.log(args, 'args>>>>>>>>>>');

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/get_reference_outline`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						title: args.title,
						primaryKeyword: args.primaryKeyword,
						threadId: threadId,
					}),
				}
			);
			console.log(response, 'response');

			if (response.ok) {
				setDisable(false);
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else if (functionName === 'add_interlinking') {
			setLoader(true);
			console.log(call?.function?.name, 'call');
			const args = JSON.parse(call.function.arguments);
			console.log(args, 'args>>>>>>>>>>');

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/add_interlinking`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						title: args.title,
						threadId: threadId,
					}),
				}
			);
			console.log(response, 'response');

			if (response.ok) {
				setDisable(false);
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else if (functionName === 'create_blog') {
			setLoader(true);

			console.log(call?.function?.name, 'call');
			const args = JSON.parse(call.function.arguments);
			console.log(args, 'args>>>>>>>>>>');

			const response = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/create_blog`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						threadId: threadId,
					}),
				}
			);
			console.log(response, 'response');

			const data = await response.json();
			if (data.message === 'success') {
				const getblog = await fetch(
					`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/actions/get_blog`,
					{
						method: 'POST',
						headers: {
							'Content-Type': 'application/json',
						},
						body: JSON.stringify({
							threadId: threadId,
						}),
					}
				);

				const blogData = await getblog.json();
				console.log(blogData, 'blogData');

				setMessages((prevMessages) => [
					...prevMessages,
					{
						role: 'assistant',
						text: blogData.data,
						error: false,
						time: getTime(),
					},
				]);

				setDisable(false);
				setLoader(false);

				return JSON.stringify({
					success: true,
					data: blogData,
				});
			}
			if (response.ok) {
				return JSON.stringify({
					success: true,
					data: await response.json(),
				});
			}
		} else {
			handleRunFailed();
			return JSON.stringify({
				success: false,
				data: 'failed',
			});
		}
		// if (call?.function?.name !== 'get_weather') return;
	};

	const getWeather = (location: any) => {
		const randomTemperature =
			Math.floor(Math.random() * (80 - 50 + 1)) + 50;
		const randomConditionIndex = Math.floor(Math.random() * 5);
		const conditions = ['Cloudy', 'Sunny', 'Rainy', 'Snowy', 'Windy'];

		return {
			location: location,
			temperature: randomTemperature,
			unit: 'F',
			conditions: conditions[randomConditionIndex],
		};
	};

	useEffect(() => {
		const createThread = async () => {
			const res = await fetch(
				`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/threads`,
				{
					method: 'POST',
				}
			);
			const data = await res.json();
			console.log(data);

			setThreadId(data.data.threadId);
		};
		createThread();
	}, []);

	const sendMessage = async (text: any) => {
		// console.log(server);
		// if (server === '') {
		// 	setServerEmpty(true);
		// 	setLoader(false);
		// 	handleRunCompleted();

		// 	setMessages((prevMessages) => [
		// 		...prevMessages,
		// 		{
		// 			role: 'assistant',
		// 			text: 'please select server',
		// 			error: true,
		// 			time: getTime(),
		// 		},
		// 	]);
		// 	return;
		// }

		const response = await fetch(
			`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/threads/${threadId}/messages`,
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ content: text }),
			}
		);

		if (response.body) {
			const stream = AssistantStream.fromReadableStream(
				response.body
			);
			handleReadableStream(stream);
		}
	};

	const submitActionResult = async (runId: any, toolCallOutputs: any) => {
		const response = await fetch(
			`${process.env.REACT_APP_SERVER_URL}/api/v1/chatbot/assistants/threads/${threadId}/actions`,
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					runId: runId,
					toolCallOutputs: toolCallOutputs,
				}),
			}
		);
		if (response.body) {
			const stream = AssistantStream.fromReadableStream(
				response.body
			);
			handleReadableStream(stream);
		}
	};

	const handleSubmit = (e: any) => {
		// if (server === '') {
		// 	const errorDiv = document.createElement('div');
		// 	errorDiv.className = 'oaerror danger';
		// 	errorDiv.innerHTML =
		// 		'<strong>Error :</strong> - Please select a server.';
		// 	errorDiv.style.textAlign = 'right';
		// 	const header = document.querySelector('body');
		// 	header?.prepend(errorDiv);

		// 	setTimeout(() => {
		// 		errorDiv.remove();
		// 	}, 3000000);

		// 	return;
		// }

		setDisable(true);
		setLoader(true);
		e.preventDefault();
		if (!userInput.trim()) return;
		setMessages((prevMessages) => [
			...prevMessages,
			{
				role: 'user',
				text: userInput,
				time: getTime(),
				error: false,
			},
		]);

		sendMessage(userInput);
		setUserInput('');
		scrollToBottom();
	};

	// textCreated - create new assistant message
	const handleTextCreated = () => {
		appendMessage('assistant', '');
	};

	// textDelta - append text to last assistant message
	const handleTextDelta = (delta: any) => {
		if (delta.value != null) {
			appendToLastMessage(delta.value);
		}
	};

	const handleRequiresAction = async (
		event: AssistantStreamEvent.ThreadRunRequiresAction
	) => {
		const serverId = 'cm7af94wd000116nz01i1t2ke';
		const UserId = 'ckof2x28a000001l2c3q4v9rt';

		const runId = event.data.id;
		const toolCalls =
			event.data.required_action.submit_tool_outputs.tool_calls;
		const toolCallOutputs = await Promise.all(
			toolCalls.map(async (toolCall: any) => {
				const result = await functionCallHandler(
					toolCall,
					serverId,
					UserId
				);
				return { output: result, tool_call_id: toolCall.id };
			})
		);
		console.log(toolCallOutputs, 'toolCallOutputs');

		setInputDisabled(true);
		submitActionResult(runId, toolCallOutputs);
	};

	const handleRunCompleted = () => {
		setDisable(false);
	};

	const handleRunFailed = () => {
		setDisable(false);
	};

	const handleReadableStream = (stream: AssistantStream) => {
		stream.on('textCreated', handleTextCreated);
		stream.on('textDelta', handleTextDelta);
		stream.on('event', (event) => {
			if (event.event === 'thread.run.requires_action')
				handleRequiresAction(event);
			if (event.event === 'thread.run.completed')
				handleRunCompleted();
		});
	};

	const appendToLastMessage = (text: any) => {
		setMessages((prevMessages) => {
			const lastMessage = prevMessages[prevMessages.length - 1];
			const updatedLastMessage = {
				...lastMessage,
				text: lastMessage.text + text,
			};
			return [...prevMessages.slice(0, -1), updatedLastMessage];
		});
	};

	const appendMessage = (role: any, text: any) => {
		const time = getTime();
		setMessages((prevMessages) => [
			...prevMessages,
			{ role, text, time, error: false },
		]);
		setLoader(false);
	};

	return (
		<>
			<div className='app-wrapper'>
				<div className='app-container'>
					<div className='chatbot-header'>
						<div className='left-header'>
							<img
								src={logos}
								alt='chatbot logo'
								className='chatbot-logo'
							/>

							<span className='chatbot-brand-text '>
								Bloggr AI - Personalized Blog
								Generator
							</span>
							<span className='active-dot'></span>
						</div>
					</div>
					<div
						className='chatbot-response'
						ref={chatContainerRef}
					>
						{messages.map((msg, index) => (
							<>
								<div
									key={index}
									className={`${
										msg.role === 'user'
											? 'ask-query chat'
											: 'ask-response content'
									}  ${
										msg.error ===
											true &&
										msg.role ===
											'assistant'
											? 'error'
											: ''
									}`}
									// dangerouslySetInnerHTML={{
									// 	__html: msg.text,
									// }}
								>
									<ReactMarkdown
										remarkPlugins={[
											remarkGfm,
										]}
									>
										{msg.text}
									</ReactMarkdown>
								</div>
								<p
									className={`${
										msg.role === 'user'
											? 'ask-query time'
											: 'ask-response time'
									}`}
								>
									{msg.time}
								</p>
							</>
						))}
						{loader && (
							<div className='message-row'>
								<span className='user-writing'>
									<span></span>
								</span>
							</div>
						)}
						{/* <ReactMarkdown remarkPlugins={[remarkGfm]}>
							{`| Keyword                  | Volume | Competition |
|--------------------------|--------|-------------|
| asi                      | 60500  | 1           |
| asi home insurance       | 1900   | 46          |
| asi homeowners insurance | 260    | 46          |`}
						</ReactMarkdown> */}
						{/* <div className='ask-response content'>
							<ReactMarkdown>
								{dataNew}
								sadasldasndl
							</ReactMarkdown>
						</div> */}
					</div>

					<div className='chatbot-footer'>
						<input
							className='message'
							value={userInput}
							placeholder='Ask To Create Blog'
							onChange={(e) => handleChange(e)}
							onKeyDown={handleKeyDown}
						/>
						<button
							onClick={handleSubmit}
							className='send-message'
							disabled={disable}
						>
							<img
								src={send}
								alt='send message icon'
							/>
						</button>
					</div>
				</div>
			</div>
		</>
	);
}

export default App;
