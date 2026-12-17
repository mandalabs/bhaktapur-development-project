FROM nginx:alpine

WORKDIR /usr/share/nginx/html

# Remove default nginx static assets
RUN rm -rf ./*

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.inc /etc/nginx/conf.d/security-headers.inc

COPY index.html ./index.html
COPY assets ./assets

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
