FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
# Visit log for the stats container (a volume in compose; nginx must start without it).
RUN mkdir -p /var/log/nginx/stats
COPY dist /usr/share/nginx/html

EXPOSE 80
