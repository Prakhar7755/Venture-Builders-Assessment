"use client";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Grid,
  ImageList,
  ImageListItem,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { DummyJsonProduct } from "@/lib/dummyjson";
import { useProductsStore } from "@/stores/productsStore";

export default function ProductDetailClient({ id }: { id: number }) {
  const fetchProduct = useProductsStore((s) => s.fetchProduct);
  const loading = useProductsStore((s) => s.loading);
  const error = useProductsStore((s) => s.error);
  const [product, setProduct] = useState<DummyJsonProduct | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchProduct(id)
      .then((p) => {
        if (cancelled) return;
        setProduct(p);
        setActiveImage((p.images && p.images[0]) || p.thumbnail || null);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [fetchProduct, id]);

  const images = useMemo(() => {
    if (!product) return [];
    const list = product.images?.length
      ? product.images
      : product.thumbnail
        ? [product.thumbnail]
        : [];
    return Array.from(new Set(list));
  }, [product]);

  return (
    <Box>
      <Button component={Link} href="/dashboard/products" sx={{ mb: 2 }}>
        Back to Products
      </Button>

      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}

      {loading && !product ? <CircularProgress size={24} /> : null}

      {product ? (
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              {activeImage ? (
                <CardMedia
                  component="img"
                  height="360"
                  image={activeImage}
                  alt={product.title}
                />
              ) : null}
              {images.length > 1 ? (
                <ImageList cols={4} rowHeight={80} sx={{ m: 0, p: 1 }}>
                  {images.map((src) => (
                    <ImageListItem
                      key={src}
                      onClick={() => setActiveImage(src)}
                      style={{ cursor: "pointer" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={product.title} loading="lazy" />
                    </ImageListItem>
                  ))}
                </ImageList>
              ) : null}
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography
                  variant="h5"
                  component="h1"
                  sx={{ fontWeight: 700 }}
                >
                  {product.title}
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  {product.category} • Rating: {product.rating ?? "-"}
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  {product.description ?? "-"}
                </Typography>
                <Typography sx={{ fontWeight: 700 }}>
                  ${product.price}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 2 }}
                >
                  Brand: {product.brand ?? "-"} • Stock: {product.stock ?? "-"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      ) : null}
    </Box>
  );
}
