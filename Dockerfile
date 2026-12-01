FROM php:8.4-apache
RUN apt-get update && apt-get install -y --no-install-recommends libsqlite3-dev \
    && docker-php-ext-install pdo_sqlite \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /var/www/var \
    && chown www-data:www-data /var/www/var \
    && chmod 700 /var/www/var
RUN printf 'upload_max_filesize=5M\npost_max_size=6M\n' > /usr/local/etc/php/conf.d/ameetis.ini
COPY dist/ /var/www/html/
COPY server/ /var/www/server/
