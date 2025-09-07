DROP DATABASE IF EXISTS logindb;

CREATE DATABASE logindb;
GO

USE logindb;
GO

DROP TABLE IF EXISTS dbo.users;

CREATE TABLE users(
	id UNIQUEIDENTIFIER NOT NULL 
		CONSTRAINT PK_users_id PRIMARY KEY
		DEFAULT NEWSEQUENTIALID(),
	username VARCHAR(50) NOT NULL
		CONSTRAINT UQ_users_username UNIQUE,
	password VARCHAR(255) NOT NULL,
);
GO

/*
ALTER TABLE users
ADD UNIQUE (username)
GO
*/

CREATE PROCEDURE createNewUser
	@username VARCHAR(50),
	@password VARCHAR(255)
AS
BEGIN
	BEGIN TRY
		IF EXISTS(SELECT 1 FROM users WHERE LOWER(username) = @username)
			BEGIN
				SELECT 
					409 AS errorNumber,
					'Username already in use. Please choose a different one.' AS errorMessage,
					NULL  AS severity,
					NULL  AS errorState,
					NULL  AS errorLine;
				RETURN;
			END

		INSERT INTO users (username, password) 
		OUTPUT inserted.id AS id
		VALUES (@username, @password);

	END TRY
	BEGIN CATCH
		SELECT
			ERROR_NUMBER()    AS errorNumber,
			ERROR_MESSAGE()   AS errorMessage,
			ERROR_SEVERITY()  AS severity,
			ERROR_STATE()     AS errorState,
			ERROR_LINE()      AS errorLine;
	END CATCH
END
GO

SELECT * FROM users;