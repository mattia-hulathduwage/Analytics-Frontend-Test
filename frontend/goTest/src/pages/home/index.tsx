import React, { useState, useEffect } from "react";
import { Box, SimpleGrid, Spinner, Select, Flex } from "@chakra-ui/react";
import Card from "../../components/Card/index.tsx";
import MonthlySalesBarChart from "../../components/BarChart/index.tsx";
import type { MonthlySalesData } from "../../components/BarChart/config.ts";
import axios from "axios";
import AgGridTable from "../../components/DataGrid/index.tsx";
import { productCols, countryRevenueCols } from "./config.ts";
import DualAxisChart from "../../components/DualAxisChart/index.tsx";
import type { ChartData } from "../../components/DualAxisChart/config.ts";

const Dashboard: React.FC = () => {
  const [monthlySales, setMonthlySales] = useState<MonthlySalesData[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>("2021");
  const [loading, setLoading] = useState<boolean>(true);

  const [monthlyRevenue, setMonthlyRevenue] = useState<ChartData[]>([]);
  const [countryRevenue, setCountryRevenue] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  const [loadingRevenue, setLoadingRevenue] = useState<boolean>(true);
  const [loadingMonthlyRevenue, setLoadingMonthlyRevenue] = useState<boolean>(true);

  useEffect(() => {
    const fetchYears = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/years");
        setAvailableYears(response.data.years);
      } catch (error) {
        console.error("Failed to fetch years:", error);
      }
    };
    fetchYears();
  }, []);

  useEffect(() => {
    const fetchMonthlySales = async () => {
      if (!selectedYear) return;

      setLoading(true);
      try {
        const endpoint = `http://localhost:8080/api/monthly_sales/${selectedYear}`;

        const response = await axios.get(endpoint);

        const formattedData: MonthlySalesData[] = response.data.map(
          (item: { month: string; sales: number }) => ({
            month: item.month,
            sales: item.sales,
          })
        );
        setMonthlySales(formattedData);
      } catch (error) {
        console.error("Failed to fetch monthly sales:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMonthlySales();
  }, [selectedYear]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/top_products");
        setProducts(response.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchCountryRevenue = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/country_revenue")
        setCountryRevenue(response.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoadingRevenue(false);
      }
    };
    fetchCountryRevenue();
  }, []);

  useEffect(() => {
    const fetchMonthlyRevenue = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/top_regions");
        const formattedData = response.data.map((item: any) => ({
          region: item.region,
          revenue: item.revenue,
          transaction_count: item.items_sold
        }));
        setMonthlyRevenue(formattedData);
      } catch (error) {
        console.log("Failed to fetch regions", error);
      } finally {
        setLoadingMonthlyRevenue(false);
      }
    };
    fetchMonthlyRevenue();
  }, []);

  return (
    <Box
      p={4}
      bg="#171821"
      h="100vh"
      w="100vw"
      display="flex"
      flexDirection="column"
    >
      <SimpleGrid
        columns={2}
        spacing={4}
        flex="1"
        width="100%"
        templateRows="repeat(2, 1fr)"
      >
        <Card title="Country-Level Revenue Table">
          {loadingProducts ? (
            <Box display="flex" alignItems="center" justifyContent="center" height="100%" minH="200px">
              <Spinner size="md" borderWidth="4px" color="blue.500" />
            </Box>
          ) : (
            <AgGridTable
              rowData={products}
              columnDefs={productCols}
              height="340px"
              rowSelection="single"
            />
          )}
        </Card>

        <Card title="Country by Revenue">
          {loadingRevenue ? (
            <Box display={'flex'} alignItems={'center'} justifyContent={'center'} height={'100%'} minH={'200px'}>
              <Spinner size="md" borderWidth="4px" color="blue.500" />
            </Box>
          ) : (
            <AgGridTable
              rowData={countryRevenue}
              columnDefs={countryRevenueCols}
              height="340px"
              rowSelection="single"
            />
          )}
        </Card>

        <Card title="Months with the Highest Sales">
          <Box height="100%" display="flex" flexDirection="column">

            <Flex justifyContent="flex-end" mb={2}>
              <Select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                width="120px"
                size="sm"
                variant="filled"
                bg="#21222D"
                color="white"
                borderColor="#4A5568"
                _hover={{ bg: "#2A2B36" }}
              >
                {availableYears.map((year) => (
                  <option style={{ color: "white", backgroundColor: "#171821" }} key={year} value={year}>
                    {year}
                  </option>
                ))}
              </Select>
            </Flex>

            {loading ? (
              <Box display="flex" alignItems="center" justifyContent="center" flex="1">
                <Spinner size="md" borderWidth="4px" color="blue.500" />
              </Box>
            ) : (
              <Box flex="1" minH="0">
                <MonthlySalesBarChart data={monthlySales} />
              </Box>
            )}
          </Box>
        </Card>

        <Card title="Top 30 Regions by Revenue">
          {loadingMonthlyRevenue ? (
            <Box display="flex" alignItems="center" justifyContent="center" height="100%" minH="200px">
              <Spinner size="md" borderWidth="4px" color="blue.500" />
            </Box>
          ) : (
            <Box
              width="100%"
              height="100%"
              overflowX="auto"
              overflowY="hidden"
              css={{
                '&::-webkit-scrollbar': { height: '12px' },
                '&::-webkit-scrollbar-track': { background: '#1D1E26' },
                '&::-webkit-scrollbar-thumb': { background: '#4A5568', borderRadius: '6px' },
                '&::-webkit-scrollbar-thumb:hover': { background: '#718096' },
              }}
            >
              <Box minWidth="1500px" height="100%">
                <DualAxisChart data={monthlyRevenue} xAxisKey="region" />
              </Box>
            </Box>
          )}
        </Card>

      </SimpleGrid>
    </Box>
  );
};

export default Dashboard;