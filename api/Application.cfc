component {
this.name = "TeamDirectoryAPI";
    
    this.sessionManagement = true;
this.sessionTimeout = CreateTimeSpan(0, 0, 30, 0);
    
    this.datasources["teamDirectory"] = {
        class: 'org.sqlite.JDBC',
        connectionString: 'jdbc:sqlite:#GetDirectoryFromPath(GetCurrentTemplatePath())#teamdirectory.db'
};
    
    this.datasource = "teamDirectory";
    
    public boolean function onApplicationStart() {
        try {
var checkQuery = new Query();
            checkQuery.setDatasource("teamDirectory");
            checkQuery.setSQL("SELECT name FROM sqlite_master WHERE type='table' AND name='Employees'");
            var result = checkQuery.execute().getResult();
            
            if (result.recordCount == 0) {
                var setupSQL = FileRead(ExpandPath("./setup.sql"));
var setupQuery = new Query();
                setupQuery.setDatasource("teamDirectory");
                setupQuery.setSQL(setupSQL);
                setupQuery.execute();
                WriteLog(text="Database initialized successfully", type="Information");
}
        } catch (any e) {
            WriteLog(text="Error initializing database: #e.message#", type="Error");
            return false;
        }
        
        return true;
    }
    
public boolean function onRequestStart(string targetPage) {
        return true;
    }
    
    public void function onError(required any exception, required string eventName) {
        WriteLog(text="Application Error in #eventName#: #exception.message#", type="Error");
    }
}
