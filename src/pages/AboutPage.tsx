import styled from 'styled-components';
import { PageWrapper, Container, Card } from '../styles/styles';

const AboutSection = styled(Card)`
  margin-bottom: 30px;
`;

const AboutTitle = styled.h2`
  color: #667eea;
  margin-top: 0;
  font-size: 28px;
`;

const Section = styled.div`
  margin: 30px 0;
`;

const SectionTitle = styled.h3`
  color: #764ba2;
  margin-bottom: 15px;
  font-size: 20px;
`;

const DeveloperCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const DeveloperImage = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 10px;
  object-fit: cover;
  border: 2px solid rgba(102, 126, 234, 0.5);
`;

const DeveloperInfo = styled.div`
  flex: 1;

  h4 {
    margin: 0 0 10px 0;
    font-size: 22px;
    color: #667eea;
  }

  p {
    margin: 5px 0;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.6;
  }
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 15px 0;

  li {
    padding: 10px 0;
    color: rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    gap: 10px;

    &::before {
      content: '✓';
      color: #34d399;
      font-weight: bold;
      font-size: 18px;
    }
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 15px 0;
`;

const TechTag = styled.span`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
`;

const AboutPage = () => {
  const currentYear = new Date().getFullYear();

  return (
    <PageWrapper>
      <Container>
        <AboutSection>
          <AboutTitle>💰 About Cryptonite</AboutTitle>

          <Section>
            <SectionTitle>Project Overview</SectionTitle>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8' }}>
              Cryptonite is a professional cryptocurrency dashboard web application built with cutting-edge
              technologies. It provides real-time insights into the top 100 cryptocurrencies with interactive
              features, live price tracking, and AI-powered investment recommendations.
            </p>
          </Section>

          <Section>
            <SectionTitle>Key Features</SectionTitle>
            <FeatureList>
              <li>Browse and search the top 100 cryptocurrencies in real-time</li>
              <li>Select up to 5 coins for personalized monitoring with localStorage persistence</li>
              <li>View detailed coin information including prices in USD, EUR, and ILS</li>
              <li>Real-time line chart showing price history every second</li>
              <li>AI-powered investment recommendations using GPT-4 API</li>
              <li>Responsive design optimized for all devices</li>
              <li>Fast, smooth performance with Redux state management</li>
              <li>No server backend required - fully client-side SPA</li>
            </FeatureList>
          </Section>

          <Section>
            <SectionTitle>Technology Stack</SectionTitle>
            <TechStack>
              <TechTag>React 18</TechTag>
              <TechTag>TypeScript</TechTag>
              <TechTag>Redux Toolkit</TechTag>
              <TechTag>React Router</TechTag>
              <TechTag>Recharts</TechTag>
              <TechTag>Styled Components</TechTag>
              <TechTag>Vite</TechTag>
              <TechTag>Axios</TechTag>
            </TechStack>
          </Section>

          <Section>
            <SectionTitle>APIs Used</SectionTitle>
            <FeatureList>
              <li>CoinGecko API - Cryptocurrency market data</li>
              <li>CryptoCompare API - Real-time price feeds</li>
              <li>OpenAI ChatGPT API - AI recommendations</li>
            </FeatureList>
          </Section>
        </AboutSection>

        <DeveloperCard>
          <DeveloperImage
            src="https://media.licdn.com/dms/image/v2/C4E03AQGhUK0Yc0DWkQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1516881519207?e=1717632000&v=beta&t=yZ7bvr5cKvzJ_cTDfVTCDl_O1Y1cR6_XxaT9JY1O3lE"
            alt="Developer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect width=%22200%22 height=%22200%22 fill=%22%23667eea%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2230%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 fill=%22white%22 font-weight=%22bold%22%3E👨%E2%80%8D%F0%9F%92%BB%3C/text%3E%3C/svg%3E';
            }}
          />
          <DeveloperInfo>
            <h4>About the Developer</h4>
            <p>
              Zohar Barda
            </p>
            <p>
              <strong>Full Stack Developer</strong> specializing in modern web technologies and
              cryptocurrency market analysis.
            </p>
            <p>
              Based in Israel 🇮🇱, with expertise in React, TypeScript, and blockchain technologies.
              Passionate about building user-friendly financial applications.
            </p>
            <p style={{ marginTop: '15px', color: 'rgba(255, 255, 255, 0.6)', fontSize: '14px' }}>
              © {currentYear} Cryptonite. All rights reserved.
            </p>
          </DeveloperInfo>
        </DeveloperCard>
      </Container>
    </PageWrapper>
  );
};

export default AboutPage;
