import { Card, AreaChart, Title, Text } from "@tremor/react";

const chartdata = [
    { date: "Jan 23", "User Churn": 167 },
    { date: "Feb 23", "User Churn": 125 },
    // ... data
    ];

export default function LiveMetric() {
    return (
        <Card className="mt-4 bg-surface ring-0">
            <Title className="text-white">Churn Reduction Trend</Title>
            <Text className="text-secondary">Impact of new retention model</Text>
            <AreaChart
                className="h-72 mt-4"
                data={chartdata}
                index="date"
                categories={["User Churn"]}
                colors={["cyan"]}
                showGridLines={false}
            />
        </Card>
    );
}