FROM busybox:1.37 AS unpack
COPY B3YOND-Website-Production.zip /tmp/site.zip
RUN mkdir /site && unzip -q /tmp/site.zip -d /site && rm /site/_redirects
COPY homepage/ /site/
RUN cp /site/studio/field/portrait-print.webp /site/studio/field/on-site.webp && chmod -R a+rX /site

FROM nginx:stable-alpine
COPY --from=unpack /site /var/www/site
COPY site.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
