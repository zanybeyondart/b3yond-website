FROM busybox:1.37 AS unpack
COPY B3YOND-Website-Production.zip /tmp/site.zip
RUN mkdir /site && unzip -q /tmp/site.zip -d /site && rm /site/_redirects
COPY homepage/ /site/
RUN chmod -R a+rX /site

FROM nginx:stable-alpine
COPY --from=unpack /site /var/www/site
COPY site.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
