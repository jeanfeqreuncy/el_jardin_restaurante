# ============================================================
# EL JARDIN - Imagen de la aplicacion (PHP 8.3 + Apache + SQL Server)
# ============================================================
FROM php:8.3-apache

LABEL org.opencontainers.image.title="El Jardin - Restaurante" \
      org.opencontainers.image.description="Sitio web y panel administrativo PHP conectado a Microsoft SQL Server" \
      org.opencontainers.image.version="1.0.0"

# Dependencias del sistema y drivers oficiales de Microsoft para SQL Server
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        ca-certificates \
        curl \
        gnupg \
        libgssapi-krb5-2 \
        unzip \
    && mkdir -p /usr/share/keyrings \
    && curl -fsSL https://packages.microsoft.com/keys/microsoft.asc \
        | gpg --dearmor -o /usr/share/keyrings/microsoft-prod.gpg \
    && echo "deb [arch=amd64 signed-by=/usr/share/keyrings/microsoft-prod.gpg] https://packages.microsoft.com/debian/12/prod bookworm main" \
        > /etc/apt/sources.list.d/mssql-release.list \
    && apt-get update \
    && ACCEPT_EULA=Y apt-get install -y --no-install-recommends msodbcsql18 unixodbc-dev \
    && pecl install sqlsrv pdo_sqlsrv \
    && docker-php-ext-enable sqlsrv pdo_sqlsrv \
    && apt-get purge -y --auto-remove unixodbc-dev gnupg \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Modulos de Apache y configuracion de PHP para el proyecto
RUN a2enmod rewrite headers \
    && { \
        echo 'expose_php = Off'; \
        echo 'display_errors = Off'; \
        echo 'log_errors = On'; \
        echo 'error_log = /proc/self/fd/2'; \
        echo 'date.timezone = America/Lima'; \
        echo 'upload_max_filesize = 8M'; \
        echo 'post_max_size = 8M'; \
    } > /usr/local/etc/php/conf.d/el-jardin.ini

WORKDIR /var/www/html

# Codigo de la aplicacion (.env queda excluido por .dockerignore)
COPY . /var/www/html/

RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 755 /var/www/html

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=5 \
    CMD php -r "exit(@file_get_contents('http://127.0.0.1/health.php') === false ? 1 : 0);"
