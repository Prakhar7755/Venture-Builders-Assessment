import { Card, CardActionArea, CardContent, Grid, Typography } from "@mui/material";
import Link from "next/link";

export default function DashboardHome() {
  return (
    <>
      <Typography variant="h4" component="h1" sx={{ mb: 2, fontWeight: 700 }}>
        Dashboard
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardActionArea component={Link} href="/dashboard/users">
              <CardContent>
                <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
                  Users
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Browse users with pagination and search.
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardActionArea component={Link} href="/dashboard/products">
              <CardContent>
                <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
                  Products
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Browse products with pagination, search, and category filter.
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
