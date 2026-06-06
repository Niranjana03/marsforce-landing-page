import "./FeatureCards.scss";
import { motion } from "framer-motion";
import containerIcon from "../../assets/Container.png";
import containerIcon2 from "../../assets/Container2.png";
import containerIcon3 from "../../assets/Container3.png";
import containerIcon4 from "../../assets/Container4.png";

const cards = [
  {
    id: 1,
    icon: containerIcon,
    title: "Backend automation",
    description:
      "Mandatory Inspections, safety awareness campaign, and tracking run on their own. No manual entry. No forgotten steps. Domestic refill sales growth.",
  },
  {
    id: 2,
    icon: containerIcon2,
    title: "Sales and support",
    description:
      "Sales flow, customer engagement, and CRM work as one system. Every customer tracked. Every opportunity captured.",
  },
  {
    id: 3,
    icon: containerIcon3,
    title: "Mandatory Inspections",
    description:
      "Compliance becomes effortless. Every home tracked. Every detail stored. Every risk flagged before it becomes a problem.",
  },
  {
    id: 4,
    icon: containerIcon4,
    title: "Delivery and tracking",
    description:
      "End-to-end visibility from warehouse to doorstep. Know where every cylinder and allied products. Know when it arrives.",
  },
];

const FeatureCard = () => {
  return (
    <section className="FeatureSection">
      {/* Header */}
      <motion.div
        className="FeatureHeader"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="FeatureLeft">
          <span className="FeatureTag">CAPABILITIES</span>
          <h2>
            What we do for your
            <br />
            business
          </h2>
          <p>
            Core systems working together to transform your distributorship from
            chaos into clarity.
          </p>
        </div>
      </motion.div>

      {/* Cards Grid */}
      <div className="FeatureCardsGrid">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            className="FeatureCard"
            initial={{ opacity: 0, y: -80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              delay: index * 0.2,
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            <div className="FeatureIconWrapper">
              <img src={card.icon} alt={card.title} className="FeatureIcon" />
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCard;
