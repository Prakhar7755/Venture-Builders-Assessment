"use client";

import {
  Alert,
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  CircularProgress,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import type { DummyJsonProduct } from "@/lib/dummyjson";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useProductsStore } from "@/stores/productsStore";

const ProductCard = memo(function ProductCard({
  product,
  onClick,
}: {
  product: DummyJsonProduct;
  onClick: (id: number) => void;
}) {
  return (
    <Card>
      <CardActionArea onClick={() => onClick(product.id)}>
        {product.thumbnail ? (
          <CardMedia
            component="img"
            height="160"
            image={product.thumbnail}
            alt={product.title}
          />
        ) : null}
        <CardContent>
          <Typography noWrap sx={{ fontWeight: 700 }}>
            {product.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {product.category}
          </Typography>
          <Typography sx={{ mt: 1 }}>
            ${product.price}{" "}
            <Typography component="span" variant="body2" color="text.secondary">
              • Rating: {product.rating ?? "-"}
            </Typography>
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
});

export default function ProductsClient() {
  const router = useRouter();
  const fetchProducts = useProductsStore((s) => s.fetchProducts);
  const fetchCategories = useProductsStore((s) => s.fetchCategories);
  const categories = useProductsStore((s) => s.categories);
  const loading = useProductsStore((s) => s.loading);
  const error = useProductsStore((s) => s.error);

  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q, 350);
  const [category, setCategory] = useState<string>("all");
  const [limit] = useState(10);
  const [page, setPage] = useState(1); // Pagination is 1-based

  const [data, setData] = useState<{ products: DummyJsonProduct[]; total: number }>({
    products: [],
    total: 0,
  });

  const skip = (page - 1) * limit;
  const totalPages = Math.max(1, Math.ceil(data.total / limit));

  useEffect(() => {
    fetchCategories().catch(() => {});
  }, [fetchCategories]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQ, category]);

  useEffect(() => {
    let cancelled = false;
    fetchProducts({ q: debouncedQ, category, limit, skip })
      .then((res) => {
        if (cancelled) return;
        setData({ products: res.products, total: res.total });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [fetchProducts, debouncedQ, category, limit, skip]);

  const onCardClick = useCallback(
    (id: number) => router.push(`/dashboard/products/${id}`),
    [router]
  );

  const items = useMemo(() => data.products, [data.products]);

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 2, fontWeight: 700 }}>
        Products
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Search products"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          fullWidth
        />
        <FormControl sx={{ minWidth: 220 }}>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            label="Category"
            value={category}
            onChange={(e) => setCategory(String(e.target.value))}
          >
            <MenuItem value="all">All</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}

      <Grid container spacing={2}>
        {items.map((p) => (
          <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <ProductCard product={p} onClick={onCardClick} />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, next) => setPage(next)}
          color="primary"
        />
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", pb: 2 }}>
          <CircularProgress size={24} />
        </Box>
      ) : null}
    </Box>
  );
}
