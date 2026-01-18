component {
    
    remote function getAllEmployees() returnformat="JSON" {
        var response = GetPageContext().getResponse();
response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        
        try {
var qryEmployees = new Query();
            qryEmployees.setDatasource("teamDirectory");
            
            qryEmployees.setSQL("
                SELECT 
                    ID,
FirstName,
                    LastName,
                    Role
                FROM 
                    Employees
                ORDER BY 
                    LastName ASC, FirstName ASC
");
            
            var result = qryEmployees.execute().getResult();
            
var employees = [];
            
            for (var row in result) {
                ArrayAppend(employees, {
                    "id": row.ID,
"firstName": row.FirstName,
                    "lastName": row.LastName,
                    "role": row.Role,
                    "fullName": row.FirstName & " " & row.LastName
                });
}
            
            return {
                "success": true,
                "data": employees,
"count": ArrayLen(employees),
                "message": "Employees retrieved successfully"
            };
            
        } catch (any e) {
            WriteLog(text="Error in getAllEmployees: #e.message#", type="Error");
            
return {
                "success": false,
                "data": [],
                "count": 0,
                "message": "Error retrieving employees: " & e.message
};
        }
    }
    
remote function searchEmployees(string searchTerm = "") returnformat="JSON" {
        var response = GetPageContext().getResponse();
        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        
        try {
            var qryEmployees = new Query();
            qryEmployees.setDatasource("teamDirectory");
            
qryEmployees.setSQL("
                SELECT 
                    ID,
                    FirstName,
                    LastName,
Role
                FROM 
                    Employees
                WHERE 
                    FirstName LIKE :searchPattern
OR LastName LIKE :searchPattern
                    OR Role LIKE :searchPattern
                ORDER BY 
                    LastName ASC, FirstName ASC
            ");
            
            qryEmployees.addParam(
name = "searchPattern",
                value = "%" & arguments.searchTerm & "%",
                cfsqltype = "CF_SQL_VARCHAR"
            );
            
var result = qryEmployees.execute().getResult();
            
            var employees = [];
            for (var row in result) {
                ArrayAppend(employees, {
"id": row.ID,
                    "firstName": row.FirstName,
                    "lastName": row.LastName,
                    "role": row.Role,
                    "fullName": row.FirstName & " " & row.LastName
});
            }
            
            return {
                "success": true,
"data": employees,
                "count": ArrayLen(employees),
                "message": "Search completed successfully"
            };
            
} catch (any e) {
            WriteLog(text="Error in searchEmployees: #e.message#", type="Error");
            
            return {
                "success": false,
"data": [],
                "count": 0,
                "message": "Error searching employees: " & e.message
            };
        }
}
}
