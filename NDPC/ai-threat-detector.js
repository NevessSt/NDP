// AI Threat Detection System for NDPC Platform
class AIThreatDetector {
    constructor(database) {
        this.database = database;
        this.threatPatterns = {
            // Data breach indicators
            dataAccess: {
                keywords: ['download', 'export', 'copy', 'transfer', 'backup', 'extract'],
                riskLevel: 'medium',
                description: 'Unusual data access patterns detected'
            },
            // Security violations
            security: {
                keywords: ['password', 'login', 'access', 'unauthorized', 'breach', 'hack', 'intrusion'],
                riskLevel: 'high',
                description: 'Potential security incident detected'
            },
            // Compliance violations
            compliance: {
                keywords: ['gdpr', 'violation', 'non-compliance', 'audit', 'regulation', 'policy'],
                riskLevel: 'high',
                description: 'Compliance violation detected'
            },
            // Suspicious activities
            suspicious: {
                keywords: ['unusual', 'suspicious', 'anomaly', 'irregular', 'unexpected', 'alert'],
                riskLevel: 'medium',
                description: 'Suspicious activity pattern identified'
            },
            // Critical system events
            critical: {
                keywords: ['system', 'failure', 'crash', 'error', 'critical', 'emergency', 'incident'],
                riskLevel: 'critical',
                description: 'Critical system event detected'
            }
        };
        
        this.initializeAI();
    }

    initializeAI() {
        console.log('AI Threat Detection System initialized');
        // Start monitoring activities
        this.startMonitoring();
    }

    // Analyze activity for potential threats
    analyzeActivity(activity) {
        const threats = [];
        const content = `${activity.title} ${activity.description} ${activity.type}`.toLowerCase();
        
        // Check against threat patterns
        for (const [patternType, pattern] of Object.entries(this.threatPatterns)) {
            const matchedKeywords = pattern.keywords.filter(keyword => 
                content.includes(keyword.toLowerCase())
            );
            
            if (matchedKeywords.length > 0) {
                const threat = {
                    type: patternType,
                    severity: this.calculateSeverity(pattern.riskLevel, matchedKeywords.length),
                    description: pattern.description,
                    matchedKeywords: matchedKeywords,
                    activityId: activity.id,
                    department: activity.department,
                    departmentName: activity.departmentName,
                    detectedAt: new Date().toISOString(),
                    aiConfidence: this.calculateConfidence(matchedKeywords.length, content.length),
                    recommendation: this.generateRecommendation(patternType, matchedKeywords)
                };
                
                threats.push(threat);
            }
        }
        
        // Advanced pattern analysis
        const advancedThreats = this.advancedAnalysis(activity, content);
        threats.push(...advancedThreats);
        
        return threats;
    }

    // Calculate threat severity
    calculateSeverity(baseLevel, keywordCount) {
        const severityMap = { low: 1, medium: 2, high: 3, critical: 4 };
        let severity = severityMap[baseLevel];
        
        // Increase severity based on keyword matches
        if (keywordCount >= 3) severity = Math.min(4, severity + 1);
        if (keywordCount >= 5) severity = 4;
        
        const levels = ['low', 'medium', 'high', 'critical'];
        return levels[severity - 1];
    }

    // Calculate AI confidence level
    calculateConfidence(keywordCount, contentLength) {
        const baseConfidence = Math.min(90, keywordCount * 15);
        const lengthFactor = Math.min(1, contentLength / 100);
        return Math.round(baseConfidence * lengthFactor);
    }

    // Generate AI recommendations
    generateRecommendation(threatType, keywords) {
        const recommendations = {
            dataAccess: [
                'Review data access logs immediately',
                'Verify authorization for data operations',
                'Implement additional access controls',
                'Monitor for data exfiltration'
            ],
            security: [
                'Investigate security incident immediately',
                'Change affected passwords',
                'Review access permissions',
                'Implement additional security measures'
            ],
            compliance: [
                'Review compliance policies',
                'Document incident for audit trail',
                'Notify relevant authorities if required',
                'Implement corrective measures'
            ],
            suspicious: [
                'Monitor user activity closely',
                'Review activity patterns',
                'Investigate anomalous behavior',
                'Consider temporary access restrictions'
            ],
            critical: [
                'Immediate system assessment required',
                'Activate incident response team',
                'Document all actions taken',
                'Prepare status reports for management'
            ]
        };
        
        const typeRecommendations = recommendations[threatType] || ['Review activity and take appropriate action'];
        return typeRecommendations[Math.floor(Math.random() * typeRecommendations.length)];
    }

    // Advanced threat analysis using behavioral patterns
    advancedAnalysis(activity, content) {
        const threats = [];
        
        // Time-based analysis
        const hour = new Date(activity.createdAt).getHours();
        if (hour < 6 || hour > 22) {
            threats.push({
                type: 'temporal_anomaly',
                severity: 'medium',
                description: 'Activity detected outside normal business hours',
                activityId: activity.id,
                department: activity.department,
                departmentName: activity.departmentName,
                detectedAt: new Date().toISOString(),
                aiConfidence: 75,
                recommendation: 'Verify if after-hours activity is authorized'
            });
        }
        
        // Priority-based analysis
        if (activity.priority === 'high' && content.includes('urgent')) {
            threats.push({
                type: 'urgency_pattern',
                severity: 'medium',
                description: 'High-priority urgent activity may indicate incident',
                activityId: activity.id,
                department: activity.department,
                departmentName: activity.departmentName,
                detectedAt: new Date().toISOString(),
                aiConfidence: 65,
                recommendation: 'Verify urgency and ensure proper approval process'
            });
        }
        
        // Content length analysis
        if (content.length < 20) {
            threats.push({
                type: 'insufficient_detail',
                severity: 'low',
                description: 'Activity description lacks sufficient detail',
                activityId: activity.id,
                department: activity.department,
                departmentName: activity.departmentName,
                detectedAt: new Date().toISOString(),
                aiConfidence: 60,
                recommendation: 'Request more detailed activity description'
            });
        }
        
        return threats;
    }

    // Process activity and create threats if detected
    processActivity(activity) {
        const detectedThreats = this.analyzeActivity(activity);
        
        if (detectedThreats.length > 0) {
            console.log(`AI detected ${detectedThreats.length} potential threats in activity: ${activity.title}`);
            
            // Store threats in database and create notifications
            detectedThreats.forEach(threat => {
                this.database.createThreat(threat);
                
                // Add to department folder
                this.database.addToDepartmentFolder(activity.department, 'threats', {
                    threatId: threat.id,
                    activityId: activity.id,
                    severity: threat.severity,
                    description: threat.description,
                    aiConfidence: threat.aiConfidence
                });
            });
        }
        
        // Always add activity to department folder
        this.database.addToDepartmentFolder(activity.department, 'activities', {
            activityId: activity.id,
            title: activity.title,
            type: activity.type,
            priority: activity.priority,
            threatsDetected: detectedThreats.length
        });
        
        return detectedThreats;
    }

    // Start continuous monitoring
    startMonitoring() {
        console.log('AI monitoring started - analyzing all new activities');
        
        // Monitor for new activities every 30 seconds
        setInterval(() => {
            this.monitorRecentActivities();
        }, 30000);
    }

    // Monitor recent activities for threats
    monitorRecentActivities() {
        const activities = this.database.getActivities();
        const recentActivities = activities.filter(activity => {
            const activityTime = new Date(activity.createdAt);
            const thirtySecondsAgo = new Date(Date.now() - 30000);
            return activityTime > thirtySecondsAgo && !activity.aiAnalyzed;
        });
        
        recentActivities.forEach(activity => {
            this.processActivity(activity);
            
            // Mark as analyzed
            activity.aiAnalyzed = true;
            this.database.updateActivity(activity.id, { aiAnalyzed: true });
        });
    }

    // Generate threat simulation for testing
    simulateThreats() {
        const simulatedThreats = [
            {
                type: 'security',
                severity: 'critical',
                description: 'Simulated: Multiple failed login attempts detected',
                department: 'it',
                departmentName: 'Information Technology',
                detectedAt: new Date().toISOString(),
                aiConfidence: 95,
                recommendation: 'Immediate investigation required - potential brute force attack'
            },
            {
                type: 'dataAccess',
                severity: 'high',
                description: 'Simulated: Large data export operation detected',
                department: 'hr',
                departmentName: 'Human Resources',
                detectedAt: new Date().toISOString(),
                aiConfidence: 88,
                recommendation: 'Verify authorization for bulk data export'
            },
            {
                type: 'compliance',
                severity: 'medium',
                description: 'Simulated: GDPR compliance check required',
                department: 'legal',
                departmentName: 'Legal Department',
                detectedAt: new Date().toISOString(),
                aiConfidence: 82,
                recommendation: 'Review data processing activities for compliance'
            }
        ];
        
        simulatedThreats.forEach(threat => {
            this.database.createThreat(threat);
        });
        
        console.log('Simulated threats created for testing');
        return simulatedThreats;
    }

    // Get threat statistics
    getThreatStats() {
        const threats = this.database.getThreats();
        const stats = {
            total: threats.length,
            active: threats.filter(t => t.status === 'active').length,
            resolved: threats.filter(t => t.status === 'resolved').length,
            critical: threats.filter(t => t.severity === 'critical').length,
            high: threats.filter(t => t.severity === 'high').length,
            medium: threats.filter(t => t.severity === 'medium').length,
            low: threats.filter(t => t.severity === 'low').length,
            byDepartment: {}
        };
        
        // Group by department
        threats.forEach(threat => {
            if (!stats.byDepartment[threat.department]) {
                stats.byDepartment[threat.department] = 0;
            }
            stats.byDepartment[threat.department]++;
        });
        
        return stats;
    }
}

// Initialize AI system when database is ready
window.initializeAI = function() {
    if (window.ndpcDatabase) {
        window.aiThreatDetector = new AIThreatDetector(window.ndpcDatabase);
        console.log('AI Threat Detection System ready');
    }
};