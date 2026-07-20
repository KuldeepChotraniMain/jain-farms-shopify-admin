import { Card, Empty, Typography } from "antd";

const { Title } = Typography;

export default function ComingSoon({ title }) {
  return (
    <Card bordered={false}>
      <Title level={4} style={{ marginBottom: 20 }}>{title}</Title>
      <Empty description={`${title} is under construction.`} />
    </Card>
  );
}
